function PlayingCardsIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="3" y="5" width="12" height="16" rx="2" />
      <path d="M9 5v16" />
      <rect x="9" y="3" width="12" height="16" rx="2" />
    </svg>
  );
}


function AddCartIcon() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width="16"
      height="16"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <rect x="4" y="3" width="16" height="18" rx="2.5" />
      <path d="M12 8v8" />
      <path d="M8 12h8" />
    </svg>
  );
}
function Svg({ viewBox = "0 0 20 20", strokeWidth = 1.5, children, ...props }) {
  return (
    <svg
      viewBox={viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth={strokeWidth}
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  );
}

function IconEdit(props) {
  return (
    <Svg {...props}>
      <path d="M13.5 3.5a1.77 1.77 0 0 1 2.5 2.5L7 15l-3.5 1L4.5 12.5l9-9Z" />
    </Svg>
  );
}

function IconTrash(props) {
  return (
    <Svg {...props}>
      <path d="M4 6h12M8 6V4.5A1.5 1.5 0 0 1 9.5 3h1A1.5 1.5 0 0 1 12 4.5V6m2 0-.6 9.2a1.5 1.5 0 0 1-1.5 1.4H6.1a1.5 1.5 0 0 1-1.5-1.4L4 6h12Z" />
    </Svg>
  );
}

function IconImageOff(props) {
  return (
    <Svg {...props}>
      <rect x="3" y="4" width="14" height="12" rx="2" />
      <path d="m3 13 3.5-3.5a1.5 1.5 0 0 1 2.1 0L13 13" />
      <circle cx="12.5" cy="7.5" r="1.2" />
    </Svg>
  );
}

function IconLayers(props) {
  return (
    <Svg {...props}>
      <path d="m10 3 7 3.5-7 3.5-7-3.5L10 3Z" />
      <path d="m3 10 7 3.5 7-3.5" />
      <path d="m3 13.5 7 3.5 7-3.5" />
    </Svg>
  );
}

function IconHash(props) {
  return (
    <Svg {...props}>
      <path d="M7.5 3 5.5 17M14.5 3l-2 14M3.5 7.5h13M3 12.5h13" />
    </Svg>
  );
}

function IconStack(props) {
  return (
    <Svg {...props}>
      <rect x="4" y="4" width="9" height="9" rx="1.5" />
      <path d="M7 16h6.5A1.5 1.5 0 0 0 15 14.5V8" />
    </Svg>
  );
}

function IconInbox(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M4 12h4l1.5 3h5L16 12h4" />
      <rect x="4" y="6" width="16" height="13" rx="2" />
    </Svg>
  );
}

function IconClose(props) {
  return (
    <Svg strokeWidth={1.6} {...props}>
      <path d="M5 5l10 10M15 5 5 15" />
    </Svg>
  );
}

function IconText(props) {
  return (
    <Svg {...props}>
      <path d="M3.5 5h13M3.5 10h13M3.5 15h8" />
    </Svg>
  );
}



function IconTerre(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="m8 3 4 8 5-5 5 15H2L8 3z" />
    </Svg>
  );
}

function IconEau(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
    </Svg>
  );
}

function IconFeu(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M8.5 14.5A2.5 2.5 0 0 0 11 12c0-1.38-.5-2-1-3-1.072-2.143-.224-4.054 2-6 .5 2.5 2 4.9 4 6.5 2 1.6 3 3.5 3 5.5a7 7 0 1 1-14 0c0-1.153.433-2.294 1-3a2.5 2.5 0 0 0 2.5 2.5z" />
    </Svg>
  );
}

function IconVent(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M17.7 7.7a2.5 2.5 0 1 1 1.8 4.3H2" />
      <path d="M9.6 4.6A2 2 0 1 1 11 8H2" />
      <path d="M12.6 19.4A2 2 0 1 0 14 16H2" />
    </Svg>
  );
}

function IconLumiere(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <circle cx="12" cy="12" r="4" />
      <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M6.34 17.66l-1.41 1.41M19.07 4.93l-1.41 1.41" />
    </Svg>
  );
}

function IconTenebres(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z" />
    </Svg>
  );
}

function IconDivin(props) {
  return (
    <Svg viewBox="0 0 24 24" {...props}>
      <path d="M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z" />
    </Svg>
  );
}

export { 
    PlayingCardsIcon, AddCartIcon, Svg, IconEdit, IconTrash, IconImageOff, IconLayers,
    IconHash, IconStack, IconInbox, IconClose, IconText, IconTerre, IconEau, IconFeu, IconVent, 
    IconLumiere, IconTenebres, IconDivin };