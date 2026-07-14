import Image from "next/image";

export default function Home() {
  return (
    <div className="flex flex-col flex-1 bg-zinc-50 font-sans dark:bg-black">

      <div className="flex flex-row p-5 justify-between bg-zinc-50 font-sans dark:bg-black">
        <h1 className="text-2xl font-bold">Graphie</h1>
        <div className="flex-row">
          <a className="p-1">graphs</a>
          <a className="p-1">about</a>
          <a className="p-1">login</a>
        </div>
      </div>

      <div className="flex w-full h-100 relative">
        <Image
          src={"/knitwork.jpg"}
          alt={"image of knitwork"}
          fill={true}
          priority
          sizes="100vw"
          style={{
            objectFit: "cover",
          }}
        ></Image>

        <div className="absolute pl-10 bg-black/20 self-center">
          <h2 className="text-6xl font-bold">Create Graphs</h2>
          <span>some beautiful flavor text to get you going</span>
        </div>

      </div>

      <div className="h-10"></div>
      <div className="m-5 self-center rounded-xl outline-1 outline-gray-500 hover:outline-white">
        <a className="text-2xl p-5 text-grey-500">go to editor</a>
      </div>

    </div>
  );
}
