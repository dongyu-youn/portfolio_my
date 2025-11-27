import { Link } from 'react-router-dom';
import { useState } from 'react';

function DesktopNav({
  menuItems,
  isActive,
  // Remove unused hoverItem/setHoverItem props, not needed now
  scrollToTop,
}) {
  const adminToken = localStorage.getItem('adminToken');
  const [hoveredIndex, setHoveredIndex] = useState(null);

  const handleMouseEnter = (index) => {
    setHoveredIndex(index);
  };

  const handleMouseLeave = () => {
    setHoveredIndex(null);
  };

  const handleLinkClick = () => {
    if (scrollToTop) scrollToTop();
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    window.location.reload();
  };

  return (
    <>
      <style>
        {`
          @keyframes lightSpread {
            0% {
              opacity: 0.45;
              transform: translateX(-50%) scale(0.45, 0.25);
            }
            65% {
              opacity: 0.45;
              transform: translateX(-50%) scale(1.13, 0.73);
            }
            100% {
              opacity: 0.45;
              transform: translateX(-50%) scale(1.22, 0.65);
            }
          }
          .light-spread-anim {
            animation: lightSpread 0.55s ease;
          }
          .light-spread-show {
            opacity: 0.5;
            transform: translateX(-50%) scale(1,0.5);
            background: radial-gradient(circle, #ae9723 0%, #ae9723bb 50%, #ae972388 85%, transparent 100%);
            filter: blur(2.5px) brightness(1.2);
            transition: opacity 0.3s;
          }
          .light-spread-hide {
            opacity: 0;
            transform: translateX(-50%) scale(1,0.5);
            background: radial-gradient(circle, #ae9723 0%, #ae9723bb 50%, #ae972388 85%, transparent 100%);
            filter: blur(2.5px) brightness(1.2);
            transition: opacity 0.3s;
          }
          .underline-glow {
            box-shadow: 0 0 14px 2px #ae9723, 0 0 32px 6px #ae9723cc;
            background: #ae9723 !important;
            position: relative;
            z-index: 2;
          }
        `}
      </style>
      <div className="hidden md:block font-sans">
        <ul className="flex items-center space-x-8">
          {menuItems.map((item, index) => {
            const isHovered = hoveredIndex === index;
            const isSelected = isActive(item.path);

            // 밑줄은: (호버중(마우스올림) 또는 현재 선택)일 때만!
            const showUnderlineGlow = isHovered || isSelected;

            return (
              <li key={index} className="relative group">
                <Link
                  to={item.path}
                  className={`block py-2 text-white text-base relative
                    hover:text-[#ae9723] transition-colors duration-300
                    ${isSelected ? 'text-[#ae9723]' : ''}`}
                  onClick={handleLinkClick}
                  onMouseEnter={() => handleMouseEnter(index)}
                  onMouseLeave={handleMouseLeave}
                >
                  <span className="relative z-10">{item.text}</span>
                  {/* 빛 번짐 효과 - 항상 같은 너비 유지 */}
                  <span
                    className={`
                      pointer-events-none
                      absolute left-1/2 top-1/2 z-0
                      w-28 h-7
                      rounded-full
                      transition-all duration-400
                      ${isHovered || isSelected ? 'light-spread-show' : 'light-spread-hide'}
                      ${isHovered ? 'light-spread-anim' : ''}
                    `}
                    style={{
                      top: '50%',
                      left: '50%',
                      transform: 'translateX(-50%) scale(1,0.5)'
                    }}
                  ></span>
                  {/* 밑줄 + 빛번짐: 호버 또는 선택 시에만 보이게 */}
                  <div
                    className={`absolute bottom-0 left-0 w-full h-0.5 bg-[#ae9723] transform origin-left
                      ${
                        showUnderlineGlow
                          ? 'transition-transform duration-300 ease-out scale-x-100 underline-glow'
                          : 'transition-transform duration-300 ease-out scale-x-0'
                      }`}
                  />
                </Link>
              </li>
            );
          })}
          <li>
            {adminToken ? (
              <div className="flex space-x-4">
                <Link
                  to="/inquiry-list"
                  className="block py-2 px-4 bg-brand-green text-white rounded-full 
                    hover:bg-brand-primary/90 hover:no-underline 
                    transition-all duration-300 transform hover:scale-105"
                >
                  문의 목록보기
                </Link>
                <button
                  onClick={handleLogout}
                  className="block py-2 px-4 bg-red-500 text-white rounded-full 
                    hover:bg-red-600 hover:no-underline 
                    transition-all duration-300 transform hover:scale-105"
                >
                  관리자 로그아웃
                </button>
              </div>
            ) : (
              <Link
                to="/project-inquiry"
                className="block py-2 px-4 bg-[#ae9723] text-white rounded
                  hover:bg-[#987e1c] hover:no-underline 
                  transition-all duration-300 transform hover:scale-105 text-base "
              >
                프로젝트 문의하기
              </Link>
            )}
          </li>
        </ul>
      </div>
    </>
  );
}

export default DesktopNav;
