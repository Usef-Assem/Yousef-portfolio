import React from "react";
import {personalInfo} from "../../data/portfolio";
function Header() {
  return <>
      <div>
        <div>
          <h1>{personalInfo.name}</h1>
          <p></p>
        </div>
        <div></div>
      </div>
  </>
}

export default Header;
