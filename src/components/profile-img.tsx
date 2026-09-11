import Image from "next/image";
import profile from "../../public/profile.png"

export default function ProfileImg() {
    return (
        <Image
            className="aspect-[4/5] w-full rounded-[1.4rem] object-cover object-center grayscale transition-all duration-700 hover:grayscale-0"
            src={profile}
            alt="foto de Kelvyn"
            height={620}
            placeholder="blur"
        />
    )
}
