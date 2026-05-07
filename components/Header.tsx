import Link from "next/link";
const Header = () => {
  return (
    <div className="bg-black py-4 flex justify-around items-center sticky top-0">
      <div className="text-white font-extrabold text-xl">
        <h1>Archery Shop</h1>
      </div>
      <div className="text-white flex justify-around gap-10 ">
        <Link href={"/Bow"}>Bow</Link>
        <Link href={"/Limbs"}>Limbs</Link>
      </div>
    </div>
  );
};
export default Header;
