import Footer from "@/components/Footer";
import Subscribe from "@/components/Subscribe";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <main className="border border-amber-500 max-w-7xl mx-auto mt-1 max-h-full p-2">  
        {/* <div > */}
          <div className="w-full h-120 rounded-xl mt-2 ">
            <img src='/siteposter.jpg' className="h-full w-full object-cover rounded-xl"/>
          </div>
          <div className="mt-4">
            <h1 className="text-xl font-semibold">LATEST COLLECTION ---</h1>
            <div className="border border-neutral-500 p-1 flex gap-4 mt-4">
              <div className="border">
                <img src='/tshirt.jpg' className="w-40" />
                <p>T shirt</p>
                <p>180 Rs</p>
              </div>
              <div className="border">
                <img src='/tshirt.jpg' className="w-40" />
                <p>T shirt</p>
                <p>180 Rs</p>
              </div>
            </div>

            {/* Speciality portion */}
            <div className=" mt-4 flex gap-3 text-center">
              <div className="w-1/3  p-4">
                <div className="p-1 w-12 border-2 rounded-full mx-auto">
                  <img src="/exchange.png" className="w-10"/>
                </div>
                <h1 className="text-xl mt-4">Easy exchange policy</h1>
                <p className="text-neutral-400">We offer hastle free exchange policy</p>
              </div>

              <div className="w-1/3  p-4">
                <div className="p-1 w-12 border-2 rounded-full mx-auto">
                  <img src="/check.png" className="w-10"/>
                </div>
                <h1 className="text-xl mt-4">& days return policy</h1>
                <p className="text-neutral-400">We provide 7 days free return policy</p>
              </div>

              <div className="w-1/3 p-4">
                <div className="p-1 w-12 border-2 rounded-full mx-auto">
                  <img src="/customer-service.png" className="w-10"/>
                </div>
                <h1 className="text-xl mt-4">Best customer support</h1>
                <p className="text-neutral-400">We provide 24/7 customer support</p>
              </div>

            </div>
            {/* Subscribe portion */}
            {/* <div> */}
              <Subscribe />
            {/* </di v> */}

            <Footer />
          </div>
        {/* </div> */}
      </main>
    </>
  );
}
