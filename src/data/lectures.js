// src/data/lectures.js
export const lectures = [
  // القسم 1 · مقدمة
  { id: 0, title: "ما هو البناء الضوئي؟", type: "video", duration: "8 دقائق", status: "done" },
  { id: 1, title: "التاريخ والاكتشاف", type: "video", duration: "11 دقائق", status: "done" },
  { id: 2, title: "اختبار القسم 1", type: "quiz", duration: "5 أسئلة", status: "done" },

  // القسم 2 · العملية
  { id: 3, title: "شرح البلاستيدات الخضراء", type: "video", duration: "14 دقيقة", status: "done" },
  { id: 4, title: "التفاعلات الضوئية التابعة للضوء", type: "video", duration: "18 دقيقة", status: "active" },
  { id: 5, title: "اختبار القسم 2", type: "quiz", duration: "8 أسئلة", status: "pending" },
  { id: 6, title: "واجب التفاعلات الضوئية", type: "assignment", duration: "3 أيام", status: "pending" },

  // القسم 3 · مواضيع متقدمة
  { id: 7, title: "دورة كالفن بعمق", type: "video", duration: "16 دقيقة", status: "pending" },
  { id: 8, title: "تجربة: قياس الأكسجين", type: "lab", duration: "نشاط مختبري", status: "pending" },
  { id: 9, title: "مسارات C4 و CAM", type: "video", duration: "20 دقيقة", status: "pending" },
  { id: 10, title: "اختبار القسم 3", type: "quiz", duration: "10 أسئلة", status: "pending" },
  { id: 11, title: "واجب المواضيع المتقدمة", type: "assignment", duration: "7 أيام", status: "pending" },

  // القسم 4 · التقييم النهائي
  { id: 12, title: "البيئة والمناخ", type: "video", duration: "18 دقيقة", status: "locked" },
  { id: 13, title: "الامتحان النهائي", type: "quiz", duration: "25 سؤال", status: "locked" },
];