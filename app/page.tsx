import Image from "next/image";

export default function Home() {
  return (
    <main>
      <header className="sticky top-0 z-10 flex justify-between items-center bg-white px-20 py shadow-amber-50 drop-shadow-xl w-auto">
        <div className="px-2 py-2 -mr-14">
          <Image
            className=""
            src="/images/logo.png"
            alt="logo.png"
            width={169}
            height={169}
          />
        </div>
        <div className="flex justify-between items-center gap-9 pr-20 font-medium text-[17px]">
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200  hover:text-[#ff5429]">
              Beranda
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Profil
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Kebijakan
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Berita
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Galeri
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Event
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Pengumuman
            </button>
          </a>
          <a href="">
            <button className=" text-[#00042c] transition-colors duration-200 hover:text-[#ff5429]">
              Layanan
            </button>
          </a>

          <svg
            xmlns="http://www.w3.org/2000/svg"
            fill="none"
            viewBox="0 0 24 24"
            strokeWidth="1.5"
            stroke="currentColor"
            className="size-6 stroke-[#00042c]"
          >
            <path
              strokeLinecap="round"
              strokeLinejoin="round"
              d="m21 21-5.197-5.197m0 0A7.5 7.5 0 1 0 5.196 5.196a7.5 7.5 0 0 0 10.607 10.607Z"
            />
          </svg>
        </div>
      </header>

      <section className="flex-row bg-white justify-between text-black">
        <div>
          <Image
            className=""
            src="/images/hometop-bg.png"
            alt="hometop-bg,png"
            width={1300}
            height={800}
          />
        </div>

        <div className="flex justify-between px-8 -mt-48 ">
          <div className="">
            <Image
              className=""
              src="/images/hometop-img@2x.png"
              alt="hometop-bg,png"
              width={600}
              height={600}
            />
          </div>{" "}
          <div className="justify-between md:w-1/2 w-full pr-4 pb-5 text-black  ">
            <h1 className="text-left pb-2 pt-7">
              <span className="font-montserrat text-3xl">
                Bergerak, Bersatu, Berprestasi
              </span>
            </h1>
            <p className="justify-end text-xl pb-3">
              Kementerian Pemuda dan Olahraga berfokus pada pengembangan bakat
              generasi muda, pembinaan prestasi olahraga, dan kemajuan kegiatan
              kepemudaan di seluruh Indonesia.
            </p>

            <div className="group inline-flex items-center gap-3 bg-[#04154d] text-white px-5 py-1 rounded-full text-[17px] transition-all mr-auto hover:mr-90 duration-300 cursor-pointer w-fit">
              <a href="/" className="font-dm-sans font-medium">
                PROFIL KEMENPORA
              </a>
              <svg
                xmlns="http://www.w3.org/2000/svg"
                fill="none"
                viewBox="0 0 24 24"
                strokeWidth="2"
                stroke="currentColor"
                className="size-5 stroke-black bg-white rounded-full p-1 transition-transform duration-300 group-hover:translate-x-1"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  d="m8.25 4.5 7.5 7.5-7.5 7.5"
                />
              </svg>
            </div>
          </div>
        </div>
      </section>

      <section className="w-full bg-white py-4 px-6 md:px-16 flex items-center justify-between text-white shadow-md">
        <div className="bg-[#38bdf8] max-w-6xl mx-auto w-full flex flex-col md:flex-row items-center justify-between rounded-xl px-5 gap-6">
          <div className="text-left font-light tracking-tight text-3xl md:text-4xl uppercase">
            <p className="text-white drop-shadow-sm">Maybank Marathon</p>
            <p className="text-white/90">2026</p>
          </div>

          <div className="flex items-center gap-2 md:gap-4 font-sans text-slate-800">
            <div className="bg-white backdrop-blur-md rounded-2xl px-6 py-3 text-center min-w-20 shadow-sm">
              <span className="block text-3xl font-extrabold">7</span>
              <span className="text-xs font-semibold text-slate-600">Hari</span>
            </div>

            <span className="text-2xl font-bold text-white">:</span>

            <div className="bg-white backdrop-blur-md rounded-2xl px-6 py-3 text-center min-w-20 shadow-sm">
              <span className="block text-3xl font-extrabold">7</span>
              <span className="text-xs font-semibold text-slate-600">Jam</span>
            </div>

            <span className="text-2xl font-bold text-white">:</span>

            <div className="bg-white backdrop-blur-md rounded-2xl px-6 py-3 text-center min-w-20 shadow-sm">
              <span className="block text-3xl font-extrabold">58</span>
              <span className="text-xs font-semibold text-slate-600">
                Menit
              </span>
            </div>
          </div>

          <div className="backdrop-blur-sm p-3 rounded-xl flex items-center justify-center">
            <Image
              src="/images/maybank-MPr47.png"
              alt="Maybank Marathon Logo"
              width={120}
              height={60}
              className="object-contain"
            />
          </div>
        </div>
      </section>
    </main>
  );
}
