import { useEffect, useRef, useState, useCallback } from "react";
import { Link } from "react-router-dom";
import { Home } from "lucide-react";
import usePageTitle from "@/hooks/usePageTitle";

import type { GameState, Obstacle } from "./dino-game/types";
import {
  BIRD_SPRITE_DOWN,
  BIRD_SPRITE_UP,
  BIRD_WING_ANIMATION_HALF_INTERVAL,
  BIRD_WING_ANIMATION_INTERVAL,
  CACTUS_SPRITE,
  CANVAS_HEIGHT,
  CANVAS_WIDTH,
  COLOR_PRIMARY,
  DINO_CONFIGS,
  DINO_X,
  GAME_SPEED_INITIAL,
  GAME_SPEED_INCREMENT,
  GAME_SPEED_MAX,
  GRAVITY,
  GROUND_Y,
  JUMP_FORCE,
  LEG_ANIMATION_FRAME_INTERVAL,
  LEG_ANIMATION_HALF_INTERVAL,
  PIXEL_SIZE,
} from "./dino-game/constants";
import {
  calculateObstacleGap,
  calculateSpawnInterval,
  canSpawnObstacle,
  checkAABBCollision,
  createBird,
  createCactus,
  createDinoHitbox,
  createObstacleHitbox,
  formatScore,
  selectObstacleType,
} from "./dino-game/utils";

const drawSprite = (
  ctx: CanvasRenderingContext2D,
  sprite: number[][],
  ox: number,
  oy: number,
  scale = PIXEL_SIZE,
): void => {
  ctx.fillStyle = COLOR_PRIMARY;
  for (let row = 0; row < sprite.length; row++) {
    for (let col = 0; col < sprite[row].length; col++) {
      if (sprite[row][col]) {
        ctx.fillRect(ox + col * scale, oy + row * scale, scale, scale);
      }
    }
  }
};

const drawDino = (ctx: CanvasRenderingContext2D, s: GameState): void => {
  const config = s.isDucking && !s.isJumping ? DINO_CONFIGS.ducking : DINO_CONFIGS.standing;
  const oy = s.dinoY - config.height;
  drawSprite(ctx, config.bodySprite, DINO_X, oy);

  const isLeftLeg = s.frameCount % LEG_ANIMATION_FRAME_INTERVAL < LEG_ANIMATION_HALF_INTERVAL;
  const legs = s.isJumping || !s.started || isLeftLeg ? config.legsLeft : config.legsRight;
  drawSprite(ctx, legs, DINO_X, oy + config.bodySprite.length * PIXEL_SIZE);
};

const drawObstacle = (ctx: CanvasRenderingContext2D, s: GameState, obs: Obstacle): void => {
  if (obs.type === "cactus") {
    drawSprite(ctx, CACTUS_SPRITE, obs.x, GROUND_Y - CACTUS_SPRITE.length * obs.scale, obs.scale);
    return;
  }
  const isWingsUp = s.frameCount % BIRD_WING_ANIMATION_INTERVAL < BIRD_WING_ANIMATION_HALF_INTERVAL;
  drawSprite(ctx, isWingsUp ? BIRD_SPRITE_UP : BIRD_SPRITE_DOWN, obs.x, obs.y, obs.scale);
};

const drawScene = (ctx: CanvasRenderingContext2D, s: GameState): void => {
  ctx.clearRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  ctx.strokeStyle = COLOR_PRIMARY;
  ctx.lineWidth = 1;
  ctx.beginPath();
  ctx.moveTo(0, GROUND_Y + 1);
  ctx.lineTo(CANVAS_WIDTH, GROUND_Y + 1);
  ctx.stroke();

  ctx.fillStyle = COLOR_PRIMARY;
  for (let i = 0; i < 30; i++) {
    const dotX = ((i * 29 + s.frameCount * 2) % (CANVAS_WIDTH + 20)) - 10;
    ctx.fillRect(dotX, GROUND_Y + 5 + (i % 3) * 3, 2, 1);
  }

  drawDino(ctx, s);
  s.obstacles.forEach((obs) => drawObstacle(ctx, s, obs));

  ctx.fillStyle = COLOR_PRIMARY;
  ctx.font = "16px monospace";
  ctx.textAlign = "right";
  ctx.fillText(formatScore(s.score), CANVAS_WIDTH - 20, 30);
};

const drawStartScreen = (ctx: CanvasRenderingContext2D, s: GameState): void => {
  drawScene(ctx, s);
  ctx.fillStyle = COLOR_PRIMARY;
  ctx.font = "18px monospace";
  ctx.textAlign = "center";
  ctx.fillText("Press Space or Tap to start", CANVAS_WIDTH / 2, 80);
};

const drawGameOver = (ctx: CanvasRenderingContext2D, s: GameState): void => {
  drawScene(ctx, s);

  ctx.fillStyle = "rgba(0, 0, 0, 0.15)";
  ctx.fillRect(0, 0, CANVAS_WIDTH, CANVAS_HEIGHT);

  const boxW = 260;
  const boxH = 90;
  const boxX = (CANVAS_WIDTH - boxW) / 2;
  const boxY = 40;

  ctx.beginPath();
  ctx.roundRect(boxX, boxY, boxW, boxH, 8);
  ctx.fillStyle = "rgba(255, 255, 255, 0.95)";
  ctx.fill();
  ctx.strokeStyle = "#d1d5db";
  ctx.lineWidth = 1;
  ctx.stroke();

  ctx.fillStyle = COLOR_PRIMARY;
  ctx.font = "bold 20px monospace";
  ctx.textAlign = "center";
  ctx.fillText("GAME OVER", CANVAS_WIDTH / 2, boxY + 30);

  ctx.font = "16px monospace";
  ctx.fillText(`Score: ${formatScore(s.score)}`, CANVAS_WIDTH / 2, boxY + 55);

  ctx.font = "13px monospace";
  ctx.fillStyle = "#888";
  ctx.fillText("Press Space or Tap to play again", CANVAS_WIDTH / 2, boxY + 78);
};

const spawnObstacle = (state: GameState): void => {
  if (!canSpawnObstacle(state)) return;

  const lastObstacle = state.obstacles[state.obstacles.length - 1] ?? null;
  const gap = calculateObstacleGap(state.speed);
  const type = selectObstacleType(state, lastObstacle, gap);
  state.obstacles.push(type === "cactus" ? createCactus() : createBird(lastObstacle, gap));
};

const hasCollision = (state: GameState): boolean => {
  const dinoBox = createDinoHitbox(state);
  return state.obstacles.some((obs) => checkAABBCollision(dinoBox, createObstacleHitbox(obs)));
};

const NotFound = () => {
  usePageTitle("Page not found");
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const gameLoopRef = useRef<number | undefined>(undefined);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const stateRef = useRef<GameState>({
    dinoY: GROUND_Y,
    dinoVelocity: 0,
    isJumping: false,
    isDucking: false,
    obstacles: [],
    frameCount: 0,
    speed: GAME_SPEED_INITIAL,
    score: 0,
    gameOver: false,
    started: false,
  });

  const gameLoop = useCallback((): void => {
    const ctx = canvasRef.current?.getContext("2d");
    if (!ctx) return;

    const s = stateRef.current;

    if (!s.started) {
      drawStartScreen(ctx, s);
      return;
    }

    if (s.gameOver) {
      drawGameOver(ctx, s);
      return;
    }

    s.dinoVelocity += GRAVITY;
    s.dinoY += s.dinoVelocity;
    if (s.dinoY >= GROUND_Y) {
      s.dinoY = GROUND_Y;
      s.dinoVelocity = 0;
      s.isJumping = false;
    }

    s.frameCount++;
    if (s.frameCount % calculateSpawnInterval(s.score) === 0) {
      spawnObstacle(s);
    }

    s.obstacles = s.obstacles.filter((obs) => {
      obs.x -= s.speed;
      return obs.x > -50;
    });

    if (s.speed < GAME_SPEED_MAX) {
      s.speed += GAME_SPEED_INCREMENT;
    }

    s.score += 0.1;
    setScore(Math.floor(s.score));

    if (hasCollision(s)) {
      s.gameOver = true;
      setGameOver(true);
      drawGameOver(ctx, s);
      return;
    }

    drawScene(ctx, s);
    gameLoopRef.current = requestAnimationFrame(gameLoop);
  }, []);

  const handleJump = useCallback((): void => {
    const s = stateRef.current;

    if (s.gameOver || !s.started) {
      Object.assign(s, {
        dinoY: GROUND_Y,
        dinoVelocity: 0,
        isJumping: false,
        isDucking: false,
        obstacles: [],
        frameCount: 0,
        speed: GAME_SPEED_INITIAL,
        score: 0,
        gameOver: false,
        started: true,
      });
      setScore(0);
      setGameOver(false);
      gameLoopRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    if (!s.isJumping) {
      s.dinoVelocity = JUMP_FORCE;
      s.isJumping = true;
    }
  }, [gameLoop]);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent): void => {
      if (e.code === "Space" || e.code === "ArrowUp") {
        e.preventDefault();
        handleJump();
      }
      if (e.code === "ArrowDown") {
        e.preventDefault();
        stateRef.current.isDucking = true;
      }
    };

    const handleKeyUp = (e: KeyboardEvent): void => {
      if (e.code === "ArrowDown") {
        stateRef.current.isDucking = false;
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("keyup", handleKeyUp);

    const ctx = canvasRef.current?.getContext("2d");
    if (ctx) drawStartScreen(ctx, stateRef.current);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("keyup", handleKeyUp);
      if (gameLoopRef.current !== undefined) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [handleJump]);

  return (
    <div className="flex min-h-dvh flex-col items-center justify-center bg-navy-950 px-6 pt-28 pb-16">
      <p className="eyebrow text-gold-400">Error 404</p>
      <h1 className="display mt-3 text-7xl text-navy-200">
        Page not found
      </h1>
      <p className="mt-4 mb-10 text-navy-400">
        This route doesn't exist, so here's a game while you're here.
      </p>

      <div className="mb-4 max-w-full overflow-hidden rounded-xl border border-navy-800 bg-navy-200 p-4">
        <div className="mb-2 flex items-center justify-between px-1">
          <span className="font-mono text-sm text-navy-600">
            Score: {formatScore(score)}
          </span>
          {gameOver && (
            <span className="font-mono text-sm text-red-600">Game over</span>
          )}
        </div>
        <canvas
          ref={canvasRef}
          width={CANVAS_WIDTH}
          height={CANVAS_HEIGHT}
          className="max-w-full cursor-pointer rounded-lg"
          style={{ imageRendering: "pixelated" }}
          onClick={handleJump}
          onTouchStart={(e) => {
            e.preventDefault();
            handleJump();
          }}
        />
      </div>

      <p className="mb-8 font-mono text-xs text-navy-500">
        Space / Up to jump · Down to duck · Tap to jump
      </p>

      <Link
        to="/"
        className="inline-flex items-center gap-2 rounded-lg bg-navy-200 px-5 py-2.5 font-medium text-navy-950 transition-colors hover:bg-white active:scale-[0.98]"
      >
        <Home size={18} />
        Back to home
      </Link>
    </div>
  );
};

export default NotFound;
