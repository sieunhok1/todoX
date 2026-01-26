import React from "react";

const Footer = ({ comletedTasksCount = 0, activedTaskCount = 0 }) => {
  return (
    <>
      {comletedTasksCount + activedTaskCount > 0 && (
        <div className="text-center">
          <p className="text-sm text-muted-foreground">
            {comletedTasksCount > 0 && (
              <>
                Tuyệt vời! Bạn đã hoàn thành {comletedTasksCount} nhiệm vụ
                {activedTaskCount > 0 &&
                  `, còn ${activedTaskCount} nhiệm vụ nữa thôi, cố lên`}
              </>
            )}
            {comletedTasksCount === 0 && activedTaskCount > 0 && (
              <>Hãy bặt đầu làm {activedTaskCount} nhiệm vụ nào !!!</>
            )}
          </p>
        </div>
      )}
    </>
  );
};

export default Footer;
