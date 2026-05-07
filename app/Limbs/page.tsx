import Link from "next/link";
import Header from "../../components/Header";
export default function Limbs() {
  return (
    <div>
      <Header />
      <div className="bg-white h-[100vh] sticky top-0">
        <div className="h-[200vh] w-[100vw]  bg-white flex flex-wrap gap-5 ">
          <div className="flex flex-col items-center w-[100vw]  px-10 py-50 justify-around">
            <div className="flex">
              <div className=" ">
                <Link href={"/mxpfoam"}>
                  <img src="mxpfoam.jpg" alt="" className="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
              <div className=" ">
                <Link href={"/mxpwood"}>
                  <img src="mxpwood.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white ">
                    Order
                  </button>
                </Link>
              </div>
              <div className="">
                <Link href={"/mxtfoam"}>
                  <img src="mxtfoam.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
              <div className="">
                <Link href={"/mxtwood"}>
                  <img src="mxtwood.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
            </div>
            <div className="flex">
              <div className="">
                <Link href={"/ns"}>
                  <img src="ns.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
              <div className="">
                <Link href={"/woodns"}>
                  <img src="woodns.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
              <div className="">
                <Link href={"/xpfoam"}>
                  <img src="xpfoam.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
              <div className="">
                <Link href={"/xpwood"}>
                  <img src="xpwood.jpg" alt="" />
                  <button className=" text-black rounded-md hover:bg-gray-600 hover:text-gray-400 transition duration-200 w-full border-2 border-white">
                    Order
                  </button>
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
