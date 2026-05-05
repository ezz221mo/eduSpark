import React from "react";
import "../../assets/css/create-lesson.css"

export default function PublishSettingsToggles({ course, update }) {
  const toggles = course.settings || {
    isPublic: true,
    allowComments: true,
    mandatory: false,
    certificate: true,
    notifyStudents: true
  };

  const toggle = (key) => {
    update("settings", {
      ...toggles,
      [key]: !toggles[key]
    });
  };

  return (
    <>
      <div className="toggle-row">
        <div>
          <div className="toggle-label">كورس عام</div>
          <div className="toggle-sub">يظهر لجميع الطلاب</div>
        </div>

        <label className="toggle">
          <input
            type="checkbox"
            checked={toggles.isPublic}
            onChange={() => toggle("isPublic")}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="toggle-row">
        <div>
          <div className="toggle-label">السماح بالتعليقات</div>
          <div className="toggle-sub">يمكن للطلاب طرح الأسئلة</div>
        </div>

        <label className="toggle">
          <input
            type="checkbox"
            checked={toggles.allowComments}
            onChange={() => toggle("allowComments")}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="toggle-row">
        <div>
          <div className="toggle-label">إتمام إلزامي</div>
          <div className="toggle-sub">وضع الكورس كإلزامي</div>
        </div>

        <label className="toggle">
          <input
            type="checkbox"
            checked={toggles.mandatory}
            onChange={() => toggle("mandatory")}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="toggle-row">
        <div>
          <div className="toggle-label">شهادة عند الإتمام</div>
          <div className="toggle-sub">منح شارة للطلاب المكتملين</div>
        </div>

        <label className="toggle">
          <input
            type="checkbox"
            checked={toggles.certificate}
            onChange={() => toggle("certificate")}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>

      <div className="toggle-row">
        <div>
          <div className="toggle-label">إشعار الطلاب</div>
          <div className="toggle-sub">إرسال بريد عند النشر</div>
        </div>

        <label className="toggle">
          <input
            type="checkbox"
            checked={toggles.notifyStudents}
            onChange={() => toggle("notifyStudents")}
          />
          <span className="toggle-slider"></span>
        </label>
      </div>
    </>
  );
}