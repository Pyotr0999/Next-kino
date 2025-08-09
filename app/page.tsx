import Search from "./componet/search";
import Text from "./componet/text-glaw";

export default function Home() {
  return (
    <div className="bg-[url('/header-img.png')] bg-cover bg-center h-screen">
    <div className="">
      <Text/>
      <Search/>
      </div>
    </div> 
  );
}
