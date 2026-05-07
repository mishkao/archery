import Link from "next/link";
import Button from "@mui/material/Button";
import Header from "../../components/Header";
export default function White() {
  return (
    <>
      <Header />

      <div className="flex w-[100vw] h-[100vh] items-center justify-center bg-black gap-26">
        <div className="flex justify-center">
          <img src="white.webp" alt="" />
        </div>
        <div className="flex gap-6 flex-col">
          <h1 className="font-extrabold text-white">White Hoyt Riser</h1>
          <p className="font-mono text-white">
            Formula SR advances the Formula platform with a lowered grip
            position and optional damped limb pocket system, maintaining Hoyt’s
            Lowered Pivot Geo...
          </p>
          <p className="font-semibold">$700</p>
          <button className="border-white border-2 border-md w-full hover:bg-gray-500 text-white">
            Add to basket
          </button>
          <button className="rounded-md border-2 border-white bg-pink-300 text-white hover:bg-blue-200 w-full">
            Order
          </button>
        </div>
      </div>
    </>
  );
}
