import Image from "next/image";
import profile from "../../public/profile.png"

export default function ProfileImg() {
    return (
        <Image
            className="rounded-2xl"
            src={profile}
            alt="foto de Kelvyn"
            height={450}
            placeholder="blur"
        />
    )
}