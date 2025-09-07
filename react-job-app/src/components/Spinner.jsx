/* eslint-disable react/prop-types */
import ClipLoader from "react-spinners/ClipLoader";

const Spinner = ({ loading }) => {
    return (
        <ClipLoader className="spin-loader" loading={loading} />
    )
}

export default Spinner