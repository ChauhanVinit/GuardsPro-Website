"use client"
import React from "react"
import { Package, ArrowUpRight, ArrowDownRight, Wrench, AlertCircle, DollarSign,} from "lucide-react"

const iconMap = {
    active: Package,
    checkedIn: ArrowUpRight,
    checkedOut: ArrowDownRight,
    inRepair: Wrench,
    overdue: AlertCircle,
    missing: Package,
    totalValue: DollarSign,
}

const MatricDashboard = ({title = "", description = "", contents = [],}) => {
    return (
        <section className="bg-[#F5FAFF] w-full 2xl:max-w-[1240px] xl:max-w-[1160px] lg:max-w-[960px] max-w-[720px] xl:px-0 px-4 mx-auto xl:pb-20 2xl:pb-28">
            <div className="max-w-[1240px] mx-auto text-center">
                {title && (
                    <h2 className="text-2xl font-semibold text-gray-900">{title}</h2>
                )}

                {description && (
                    <p className="mt-2 text-gray-600 max-w-[600px] mx-auto">{description}</p>
                )}

                {contents.length > 0 && (
                    <div className="mt-10 grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-7 gap-4">
                        {contents.map((item, index) => {
                            const Icon = iconMap[item.type]

                                return (
                                    <div key={index} className="bg-white rounded-xl p-4 shadow-sm border border-gray-100 flex flex-col items-start">
                                        <div className="flex items-center gap-2 text-gray-500 text-xs uppercase font-medium">
                                            {Icon && <Icon size={14} />}
                                            {item.label}
                                        </div>

                                        <div className="mt-2 text-2xl font-semibold text-gray-900">
                                            {item.value}
                                        </div>

                                        {item.change && (
                                            <span className={`mt-1 text-xs font-medium ${
                                                item.status === "negative"
                                                ? "text-red-500"
                                                : "text-green-600"
                                            }`}>
                                            {item.change}
                                            </span>
                                        )}

                                        {item.tag && (
                                            <span className={`mt-2 px-2 py-0.5 rounded-full text-xs font-medium ${
                                                item.tag === "High"
                                                ? "bg-red-50 text-red-600"
                                                : "bg-green-50 text-green-600"
                                            }`}>
                                            {item.tag}
                                            </span>
                                        )}
                                    </div>
                                )
                            })
                        }
                    </div>
                )}
            </div>
        </section>
    )
}

export default MatricDashboard
