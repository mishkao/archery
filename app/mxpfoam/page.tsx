import Link from "next/link";
import Button from "@mui/material/Button";
import Header from "../../components/Header";
export default function Mxpfoam() {
  return (
    <>
      <Header />

      <div className="flex w-[100vw] h-[100vh] items-center justify-center bg-white gap-26">
        <div className="flex justify-center">
          <img src="mxpfoam.jpg" alt="" />
        </div>
        <div className="flex gap-6 flex-col">
          <h1 className="font-extrabold text-black">MXP-XP</h1>
          <p className="font-mono text-black">
            Graphene Foam Core High modulus Carbon 28 to 48 lbs
          </p>
          <p className="font-semibold">$700</p>
          <button className="border-black border-2 border-md w-full hover:bg-gray-500 text-black">
            Add to basket
          </button>
          <button className="rounded-md border-2 border-black bg-pink-300 text-black hover:bg-blue-200 w-full">
            Order
          </button>
        </div>
      </div>
    </>
  );
}
