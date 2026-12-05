import { useState } from "react";

const Avatar = ({ src, name, big }: { src: string; name: string; big?: boolean }) => {
  const [bad, setBad] = useState(false);
  const cls = `${big ? "h-48 w-48 text-5xl" : "h-36 w-36 text-3xl"} rounded-full border-2 border-brand`;
  return bad ? (
    <div className={`${cls} grid place-items-center bg-card font-display`}>{name.split(" ").map((w) => w[0]).slice(0, 2).join("")}</div>
  ) : (
    <img src={src} alt={name} onError={() => setBad(true)} className={`${cls} object-cover object-[50%_25%]`} />
  );
};
export default Avatar;
