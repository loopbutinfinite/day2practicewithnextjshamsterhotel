import AwardsSection from "./Components/AwardsSection/AwardsSection";
import NavbarSection from "./Components/NavBarSection/NavbarSection";
import OurRooms from "./Components/OurRoomsSection/OurRooms";
import PackagesSection from "./Components/PackagesSection/PackagesSection";
import AmenitiesSection from "./Components/AmenitiesSection/AmenitiesSection";
import ReserveSection from "./Components/ReserveSection/ReserveSection";
import FooterSection from "./Components/FooterSection/FooterSection";


export default function Home() {
  return (
    <div className="grid w-screen min-h-screen justify-center font-sans bg-[#ffffff]">
      <main className="">
        <NavbarSection/>
        <AwardsSection/>
        <OurRooms/>
        <PackagesSection/>
        <AmenitiesSection/>
        <ReserveSection/>
        <FooterSection/>
      </main>
    </div>
  );
}
