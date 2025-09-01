export default function Tooltip({ onClose }) {
  return (
    <div className="w-[350px] md:w-[400px] mx-auto absolute top-13 bg-white rounded-xl shadow-lg p-6 space-y-6 text-gray-800">
      <div className="bg-[#F1F1F1] p-2">
        <h2 className="font-bold">
          UMF
          <span className="font-normal ml-1">
            is the strength and purity rating of Manuka honey.
          </span>
        </h2>
        <div className="flex justify-between gap-2 text-sm font-semibold mt-3">
          <p className="text-[#E87722] border-b-5 pb-3 w-full">10+</p>
          <p className="text-[#E10600] border-b-5 pb-3 w-full">15+</p>
          <p className="text-[#CE0F69] border-b-5 pb-3 w-full">20+</p>
          <p className="text-[#830065] border-b-5 pb-3 w-full">24+</p>
          <p className="text-[#0085CA] border-b-5 pb-3 w-full">26+</p>
          <p className="text-[#3BAD4E] border-b-5 pb-3 w-full">28+</p>
          <p className="text-[#203E96] border-b-5 pb-3 w-full">30+</p>
        </div>

        <p className="text-xs text-gray-600 mt-2">
          The higher the number, the greater the potency and rarity of Manuka
          honey.
        </p>
      </div>

      <div className="bg-[#F1F1F1] p-2">
        <h2 className="font-bold">
          MGO
          <span className="font-normal ml-1">
            is the key natural compound that gives Manuka honey its special
            antibacterial strength.
          </span>
        </h2>
        <div className="flex justify-between overflow-x-auto gap-2 text-sm font-semibold mt-3">
          <span className="text-[#E87722] border-b-5 pb-3 w-full">263+</span>
          <span className="text-[#E10600] border-b-5 pb-3 w-full">514+</span>
          <span className="text-[#CE0F69] border-b-5 pb-3 w-full">829+</span>
          <span className="text-[#830065] border-b-5 pb-3 w-full">1122+</span>
          <span className="text-[#0085CA] border-b-5 pb-3 w-full">1282+</span>
          <span className="text-[#3BAD4E] border-b-5 pb-3 w-full">1450+</span>
          <span className="text-[#203E96] border-b-5 pb-3 w-full">1620+</span>
        </div>

        <p className="text-xs text-gray-600 mt-2">
          The higher the number, the higher the antibacterial properties in the
          honey.
        </p>
      </div>

      <div className="flex justify-center">
        <button
          onClick={onClose}
          className="text-sm text-gray-500 hover:text-gray-800 font-medium"
        >
          Close
        </button>
      </div>
    </div>
  );
}
