import SubHeader from "@/app/components/SubHeader";

export const metadata = {
    title: "Back-Office Dashboard | Manage Guards and Operations | GuardsPro",
    description: "Monitor guards, operations, reports, and security activities in one powerful back-office dashboard designed for modern security companies.",
};

export default function BackOfficeDashboardLayout({ children }) {
    return (
        <>
            {/* <SubHeader /> */}
            {children}
        </>
    );         
}
