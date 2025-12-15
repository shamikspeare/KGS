import img1 from "../assets/1.jpg"; // adjust the path based on location
import img2 from "../assets/2.jpg";
import img3 from "../assets/3.jpg"
import img4 from "../assets/4.jpg";
import img5 from "../assets/5.jpg";
import img6 from "../assets/6.jpg";
import img7 from "../assets/7.jpg";
import img8 from "../assets/8.jpg";
import img9 from "../assets/9.jpg";
import img10 from "../assets/10.jpg";
import img11 from "../assets/11.jpg";
import img12 from "../assets/12.jpg";
import img13 from "../assets/13.jpg";
import img14 from "../assets/14.jpg";

const Clients = () => {
  const pictures1 = [img1, img2, img3, img4, img5, img6, img7]
  const pictures2 = [img8, img9, img10, img11, img12, img13, img14]


  return (
    <div id='clients' className="flex justify-center items-center py-8 my-9">
      {/* Section container */}
      <div className="w-full">
        <div className="flex justify-center items-center">
          <h2 className="mb-4 text-[80px] pl-6 font-bold bg-gradient-to-r from-slate-700 via-blue-700 to-slate-700 bg-clip-text text-transparent">Our Clients</h2>
        </div>

        {/* Clients row 1 - Left to Right */}
        <div className="relative w-full overflow-hidden py-4 my-4 group">
          <div className="flex flex-row flex-nowrap w-max animate-scroll-right group-hover:[animation-play-state:paused]">
            {[...pictures1, ...pictures1, ...pictures1].map((pics, index) => (
              <img key={`p1-${index}`} src={pics} className="flex-shrink-0 w-[60px] md:w-[90px] lg:w-[120px] m-2 md:m-4 lg:m-7 rounded-md" alt={`Client 1-${index}`} />
            ))}
          </div>
        </div>

        {/* Clients row 2 - Right to Left */}
        <div className="relative w-full overflow-hidden py-4 my-4 group">
          <div className="flex flex-row flex-nowrap w-max animate-scroll-left group-hover:[animation-play-state:paused]">
            {[...pictures2, ...pictures2, ...pictures2].map((pics, index) => (
              <img key={`p2-${index}`} src={pics} className="flex-shrink-0 w-[60px] md:w-[90px] lg:w-[120px] m-2 md:m-4 lg:m-7 rounded-md" alt={`Client 2-${index}`} />
            ))}
          </div>
        </div>
      </div>
    </div>
  )
}

export default Clients