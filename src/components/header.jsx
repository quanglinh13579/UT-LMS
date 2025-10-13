import { Link } from "react-router-dom";
import { useState } from "react";

function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="flex items-center justify-between w-full h-[88px] px-[24px] md:px-[72px] py-[24px] border-b border-[rgba(187,233,255,1)] bg-transparent relative">
      <div className="flex items-center gap-[24px] md:gap-[48px]">
        <div className="flex items-center text-center gap-[5px]">
          <Link
            to="/"className="inline-block rounded-[10px] shadow-[#1B3C6C29]"
          >
            <img
              src="/image/Logo.png"
              alt="Logo"
              className="w-[40px] h-[40px]"
            />
          </Link>
          <div className="text-[20px] md:text-[24px] leading-[30px] font-bold tracking-[0px] mb-[5px] py-[5px]">
            <span>UT</span> <span>LMS</span>
          </div>
        </div>

        <div
          className={`${
            isOpen? "flex flex-col absolute top-[88px] left-0 w-full bg-white p-5 border-t border-[rgba(187,233,255,1)] z-50"
              : "hidden md:flex"
          } md:static md:flex-row md:bg-transparent md:border-none md:p-0 items-center`}
        >
          <a href="#" className="w-[96px] h-[40px] flex items-center justify-center text-center rounded-full bg-[#BBE9FF] text-[#45B6EB] font-medium"
          > ホーム
          </a>

          <ul className="list-none flex md:flex-row flex-col gap-[20px] md:ml-[20px] mt-[10px] md:mt-0">
            <li>
              <Link
                to="/"className="no-underline text-[#343A40] font-medium text-[16px] hover:text-[rgba(69,182,235,1)] transition"
              > コース検索
              </Link>
            </li>
            <li>
              <Link
                to="/courses"className="no-underline text-[#343A40] font-medium text-[16px] hover:text-[rgba(69,182,235,1)] transition"
              >  講師検索
              </Link>
            </li>
            <li>
              <a href="#" className="no-underline text-[#343A40] font-medium text-[16px] hover:text-[rgba(69,182,235,1)] transition"
              > フォーラム
              </a>
            </li>
          </ul>
        </div>
      </div>

      <div className="flex items-center gap-[12px] md:gap-[24px]">
        <div className="flex items-center gap-[24px]">
          <a href="#" className="w-[120px] h-[40px] flex items-center justify-center border border-[#DEE2E6] text-[#495057] rounded-[24px] shadow-[0_0_1px_#A58D8D29] text-[14px] md:text-[16px]"
          > ログイン
          </a>
          <a
            href="#" className="w-[120px] h-[40px] flex items-center justify-center bg-[#45B6EB] text-white rounded-[24px] shadow-[0_0_1px_#1B3C6C24] hover:bg-[rgba(9,128,183,1)] transition text-[14px] md:text-[16px]"
          >
            登録
          </a>
        </div>

        <div
          className="flex flex-col justify-between w-[24px] h-[18px] cursor-pointer md:hidden ml-[8px]"
          onClick={() => setIsOpen(!isOpen)}
        >
          <span
            className={`block h-[3px] w-full bg-[#333] rounded-[2px] transition-all ${
              isOpen ? "rotate-45 translate-y-[7px]" : ""
            }`}
          ></span>
          <span
            className={`block h-[3px] w-full bg-[#333] rounded-[2px] transition-all ${
              isOpen ? "opacity-0" : ""
            }`}
          ></span>
          <span
            className={`block h-[3px] w-full bg-[#333] rounded-[2px] transition-all ${
              isOpen ? "-rotate-45 -translate-y-[7px]" : ""
            }`}
          ></span>
        </div>
      </div>
    </header>
  );
}

export default Header;
