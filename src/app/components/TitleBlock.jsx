'use client';

import Image from 'next/image'
// import profilePic from './public/minimized_side_profile.jpg'
import profilePic from './public/cropped_avatar.jpg'
import emailLogo from './public/email-logo.png';
import personLogo from './public/person-logo.png';
import codebergLogo from './public/codeberg-logo2.png';
import curseforgeLogo from './public/curseforge-logo.png';

export default function TitleBlock() {
  return (
    <div className="titleblock-container">
      <div className="image-name-block">
        <div className="image-block">
          <Image 
            src={profilePic}
            alt="profile-img"
            height={350}
          />
        </div>
        <div className="name-block">
          <h className="profile-name">SKYYE BERNADETTE</h>
        </div>
      </div>
      <div className="profile-socials">
        <p>
        <Image
          className="profile-logo-img"
          src={emailLogo}
          alt="email-img"
          height={16}
        />: skyye.bernadette@proton.me</p>
        <p>
        <Image
          className="profile-logo-img"
          src={personLogo}
          alt="person-img"
          height={16}
        />: (she/her)</p>
        <p>
        <Image
          className="profile-logo-img"
          src={codebergLogo}
          alt="codeberg-img"
          height={16}
        />: <a href="https://codeberg.org/clearskyye" target="_blank">clearskyye</a></p>
        <p>
        <Image
          id="curseforge-logo"
          className="profile-logo-img"
          src={curseforgeLogo}
          alt="curseforge-img"
          width={16}
        />: <a href="https://legacy.curseforge.com/members/UmamiKin/projects" target="_blank">ClearSkyye</a></p>
      </div>
    </div>
  );
}

