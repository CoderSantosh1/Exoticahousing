import { Reveal } from "./ui";

const banks = [
  ["bank-of-baroda.png", "bob"],
  ["idfc.png", "idfc"],
  ["axisbank.png", "axisbank"],
  ["hdfc.png", "hdfc"],
  ["icici.png", "icici"],
  ["punjab-national.png", "punjab national"],
  ["SBI.svg", "sbi"],
];

export default function Banks() {
  return (
    <div className="bg-sand py-20 max-lg:py-10">
      <div className="wrap">
        <Reveal as="h2" className="title">
          <span className="block">Empowering dreams with leading<br />financial institutions</span>
        </Reveal>
        {/* endless logo strip: the list is repeated once and moved by half its width */}
        <div className="@container mt-10 overflow-hidden max-md:mt-8">
          <div className="m-0 flex w-max animate-[marquee_35s_linear_infinite]">
            {[...banks, ...banks].map(([file, alt], i) => (
              <div key={i} className="m-0 w-[50cqw] flex-none sm:w-[33.333cqw] md:w-[25cqw] lg:w-[20cqw] xl:w-[16.666cqw]">
                <div className="m-[5px] flex h-[65px] items-center justify-center border! border-[#00000012] p-[10px]">
                  <img src={`/images/${file}`} alt={alt} className="w-[90px]!" />
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
