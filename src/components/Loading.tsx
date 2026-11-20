import { Loader2 } from "lucide-react";

const Loading = ({ parentClassName = "", spinnerClassName = "" }) => (
  <div
    className={`size-full flex items-center justify-center bg-zinc-600/40 p-4 rounded-lg ${
      parentClassName ?? ""
    }`}
  >
    <Loader2
      size={28}
      className={`animate-spin text-white ${spinnerClassName ?? ""}`}
    />
  </div>
);

export default Loading;
