const SlicerItem = ({ type, active, onClick }) => {
  return (
    <button
      style={{
        color: "white",
        opacity: active ? 1 : 0.4
      }}
      className={`slicer-item ${type}`}
      onClick={onClick}
    >
    {type}
    </button>
  );
};

export default SlicerItem;