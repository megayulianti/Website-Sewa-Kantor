import type { Office } from "../types/type";

interface OfficeCardProps {
  office: Office;
}

export default function OfficeCard({ office }: OfficeCardProps) {
  const baseURL = "http://127.0.0.1:8000/storage";

  return (
    <div className="card">
      <div className="flex flex-col rounded-[20px] border border-[#E0DEF7] bg-white overflow-hidden">
        <div className="relative w-full h-[200px]">
          <p className="absolute top-5 left-5 rounded-full px-4 py-1 bg-[#0D903A] font-bold text-sm text-white">
            Popular
          </p>

          <img
            src={
              office.thumbnail
                ? `${baseURL}/${office.thumbnail}`
                : "/assets/images/thumbnails/default.png"
            }
            className="w-full h-full object-cover"
            alt="thumbnail"
          />
        </div>

        <div className="flex flex-col p-5 pb-[30px] gap-4">
          <h3 className="line-clamp-2 font-bold text-[22px] h-[72px]">
            {office.name}
          </h3>

          <div className="flex items-center justify-between">
            <p className="font-semibold text-xl">
              Rp {Number(office.price).toLocaleString("id-ID")}
            </p>

            <div className="flex items-center gap-2">
              <p className="font-semibold">{office.duration} days</p>
              <img src="/assets/images/icons/clock.svg" className="w-6 h-6" />
            </div>
          </div>

          <hr />

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-2">
              <img src="/assets/images/icons/location.svg" className="w-6 h-6" />
              <p className="font-semibold">
                {office.city?.name ?? "Unknown City"}
              </p>
            </div>

            <div className="flex items-center gap-2">
              <p className="font-semibold">4.5/5</p>
              <img src="/assets/images/icons/Star 1.svg" className="w-6 h-6" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}