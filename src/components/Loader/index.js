import { RingLoader } from "react-spinners";

function Loader() {
  return (
    <div className="h-100 d-flex justify-content-center align-items-center">
      <RingLoader color="#ffb700ff" />
    </div>
  );
}

export default Loader;
