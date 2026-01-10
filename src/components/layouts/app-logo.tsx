import Link from "next/link";

const AppLogo = () => {
  return (
    <Link href="/" className="flex items-center text-gradient space-x-2">
      <div className="text-[22px] font-semibold">
        LearnPhysicx
        {/* <span className="text-blue-600">Learn</span>
        <span className="text-orange-600">Physicx</span> */}
      </div>
    </Link>
  );
};

export default AppLogo;
