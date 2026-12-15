import {useState} from 'react';
import { IconImageOff } from "../atoms/Icons";

function CarteImage({src, alt, className, fallbackClassName}) {
const [failed, setFailed] = useState(false);
if(!src || failed) {
    return ( <IconImageOff className={fallbackClassName} /> );
}
return (
    <img
      src={src}
      alt={alt}
      loading="lazy"
      className={className}
      onError={() => setFailed(true)}
    />
  );
}
export default CarteImage;