import Layout from "../components/course_approvals-admin/Layout";
import useCourses from "../hooks/useCourses";
import FilterTabs from "../components/course_approvals-admin/FilterTabs";
import ApprovalList from "../components/course_approvals-admin/ApprovalList";
import RejectModal from "../components/course_approvals-admin/RejectModal";
import Toast from "../components/course_approvals-admin/Toast";
import styles from "../assets/css/CourseApprovalsPage.module.css";

export default function CourseApprovalsPage() {
  const {
    courses,
    setFilter,
    filter,
    approveCourse,
    rejectCourse,
    toast,
    rejectId,
    setRejectId,
  } = useCourses();

  return (
    <Layout>

      <FilterTabs filter={filter} setFilter={setFilter} />

      <ApprovalList
        courses={courses}
        onApprove={approveCourse}
        openRejectModal={setRejectId}
      />

      <RejectModal
        rejectId={rejectId}
        onClose={() => setRejectId(null)}
        onConfirm={(id) => {
          rejectCourse(id);
          setRejectId(null);
        }}
      />

      <Toast toast={toast} />

    </Layout>
  );
}