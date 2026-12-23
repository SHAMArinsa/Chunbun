/* Large picture at the top of a page. Phones get the small copy.
   Both files are in src/assets/web and are 800 and 1600 pixels wide. */
export default function WideImage({ small, large, alt = "", ...rest }) {
  return <img src={large} srcSet={`${small} 800w, ${large} 1600w`} sizes="100vw" alt={alt} fetchPriority="high" {...rest} />;
}
