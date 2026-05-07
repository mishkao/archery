import Link from "next/link";
import Button from "@mui/material/Button";
export default function Purple1() {
  return (
    <>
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
      <div className="flex w-[100vw] h-[100vh] items-center justify-center bg-black gap-26">
        <div className="flex justify-center">
          <img src="purple1.webp" alt="" />
        </div>
        <div className="flex gap-6 flex-col">
          <h1 className="font-extrabold">Purple Hoyt Riser</h1>
          <p className="font-mono">
            Formula SR advances the Formula platform with a lowered grip
            position and optional damped limb pocket system, maintaining Hoyt’s
            Lowered Pivot Geo...
          </p>
          <p className="font-semibold">$700</p>
          <button className="border-gray-700 border-2 border-md w-full hover:bg-gray-500">
            Add to basket
          </button>
          <button className="rounded-md border-2 border-gray-700 bg-pink-300 hover:bg-blue-200 w-full">
            Order
          </button>
        </div>
      </div>
    </>
  );
}
