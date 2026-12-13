import Chat from "@/components/chat/Chat";
import usePageTitle from "@/hooks/usePageTitle";

const Home = () => {
  usePageTitle();
  return <Chat />;
};

export default Home;
