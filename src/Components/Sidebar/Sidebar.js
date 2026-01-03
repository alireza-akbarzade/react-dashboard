import React from "react";
import { AiOutlineHome } from "react-icons/ai";
import { MdProductionQuantityLimits } from "react-icons/md";
import { BiCommentDetail } from "react-icons/bi";
import { FiUsers } from "react-icons/fi";
import { BsBagCheck, BsCurrencyDollar } from "react-icons/bs";

import "./Sidebar.css";

export default function Sidebar() {
  return (
    <div className="sidebar">
      <h1 className="sidebar-title">به داشبورد خود خوش آمدید</h1>

      <ul className="sidebar-links">
        <li>
          <a>
            <AiOutlineHome className="icon" />
            صفحه اصلی
          </a>
        </li>
        <li className="active">
          <a>
            <MdProductionQuantityLimits className="icon" />
            محصولات
          </a>
        </li>
        <li>
          <a>
            <BiCommentDetail className="icon" />
            کامنت ها
          </a>
        </li>
        <li>
          <a>
            <FiUsers className="icon" />
            کاربران
          </a>
        </li>
        <li>
          <a>
              <BsBagCheck className="icon" />
              سفارشات
          </a>
        </li>
        <li>
          <a>
              <BsCurrencyDollar className="icon" />
              تخفیف ها
          </a>
        </li>
      </ul>
    </div>
  );
}
