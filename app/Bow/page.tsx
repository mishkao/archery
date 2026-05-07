import Link from "next/link";
import Button from "@mui/material/Button";

export default function Bow() {
  return (
    <div className=" ">
      <div className="bg-white py-4 flex justify-around items-center sticky top-0">
        <div className="text-black font-extrabold text-xl">
          <Link href={"/"} className="text-black font-extrabold">
            Home
          </Link>
        </div>
        <div className="text-black flex justify-around gap-10 ">
          <Link href={"/Bow"}>Bow</Link>
          <Link href={"/Limbs"}>Limbs</Link>
        </div>
      </div>
      <div className="text-6xl text-bleck flex justify-center items-center font-extrabold h-60">
        <h1>RISER</h1>
      </div>
      <div className="h-[200vh] w-[100vw]  bg-black flex gap-5 flex-col">
        <div className="flex flex-col items-center   px-10 py-50 justify-around">
          <div className="flex">
            <div className=" ">
              <Link href={"/Black"}>
                <img src="black.webp" alt="" className="rounded-full" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
            <div className=" ">
              <Link href={"/Blue"}>
                <img src="blue.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white ">
                  Order
                </button>
              </Link>
            </div>
            <div className="">
              <Link href={"/gray"}>
                <img src="gray.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
            <div className="">
              <Link href={"/Orange"}>
                <img src="orange.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
          </div>
          <div className="flex">
            <div className="">
              <Link href={"/Pink"}>
                <img src="pink.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
            <div className="">
              <Link href={"/Purple1"}>
                <img src="purple1.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
            <div className="">
              <Link href={"/White"}>
                <img src="white.webp" alt="" />
                <button className=" text-white rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                  Order
                </button>
              </Link>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
