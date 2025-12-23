import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export const LeftMenuBox = (props) => {
  return (
    <div className="leftbar-menu-box">
      <p className="title">{props.title}</p>
      <ul>
        {props.listDetail.map((item) => (
          <li key={item.id}>
            <div className="leftMenu-item">
              <span>{item.menuItem}</span>
              <ArrowForwardIosIcon style={{ fontSize: 14, color: "#888" }} />
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export const LeftMenuBox2 = (props) => {
  const { title, listDetail } = props;

  return (
    <div className="leftbar-menu-box">
      <p className="title">{title}</p>
      <ul>
        {listDetail.map((item) => (
          <li key={item.id}>
            <span>{item.menuItem}</span>
          </li>
        ))}
      </ul>
    </div>
  );
};
