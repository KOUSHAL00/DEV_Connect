import { LoaderCircle } from "lucide-react";

function Loader() {
  return (
    <div className="flex justify-center items-center h-screen">
      <LoaderCircle className="animate-spin text-blue-500 w-10 h-10" />
    </div>
  );
}

export default Loader;
