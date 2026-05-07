import Link from "next/link";
import Header from "../components/Header";
export default function Home() {
  return (
    <div>
      <Header />
      <div className="w-[100vw] h-[96vh] flex justify-center items-center gap-10 bg-black">
        <div className=" w-[30vw] flex flex-col gap-6">
          <h1 className="text-white text-4xl font-bold">Archery</h1>
          <p className="text-amber-100">
            Step into the world of archery with us! Our shop is built for
            everyone—from first-time shooters to experienced bowmasters. Explore
            our range of gear, get expert advice, and enjoy the journey of
            improving your aim.
          </p>
          <button className="bg-black text-white rounded-2xl px-4 py-1 hover:bg-amber-50 hover:text-black  hover:border-black border-2 transition-all duration-200">
            <a href="">Contact</a>
          </button>
        </div>
        <div className=" flex">
          <img src="bow.jpg" alt="" className="rounded-2xl w-70 h-90" />
        </div>
      </div>
      <div className="w-[100vw] h-[100vh] flex justify-center items-center flex-col gap-4">
        <h1 className="text-3xl font-bold">Who are we</h1>
        <p>
          We provide quality archery gear and honest guidance for all skill
          levels. Our goal is to help every archer find the right equipment and
          shoot with confidence.
        </p>
        <button className="px-6 py-2 bg-black text-white rounded-2xl hover:bg-amber-50 hover:text-black hover:border-black border-2 transition-all duration-200">
          Order
        </button>
      </div>
    </div>
  );
}
