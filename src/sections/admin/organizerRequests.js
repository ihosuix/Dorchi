export function organizerRequestsSection() {
  return `
        <section class="flex flex-col gap-6">

            <div class="flex flex-col gap-y-2">
                <h2 class="font-pelak text-base font-semibold">
                 درخواست ها
                </h2>

                <p class="font-pelak font-medium text-sm text-gray-500">
                    درخواست های ارتقا حساب
                </p>
            </div>

            <div class="w-full overflow-x-auto rounded-xl border border-gray-300">

                <table class="w-full text-sm text-right">

                    <thead class="bg-blue2">
                        <tr class="font-pelak font-semibold text-xs text-blue1">
                            <th class="p-4">نام و نام خانوادگی</th>
                            <th class="p-4">شماره تماس</th>
                            <th class="p-4">حوزه فعالیت</th>
                            <th class="p-4">نام مجموعه</th>
                            <th class="p-4">آدرس</th>
                            <th class="p-4">وضعیت</th>
                            <th class="p-4">عملیات</th>
                        </tr>
                    </thead>

                    <tbody class="[&>tr:nth-child(odd)]:bg-white [&>tr:nth-child(even)]:bg-blue2 font-pelak font-semibold text-xs">
                       <tr>
                        <td class="p-4">علی رضایی</td>
                        <td class="p-4">09123456789</td>
                        <td class="p-4">آموزشی</td>
                        <td class="p-4">مجموعه دانش‌گستر</td>
                        <td class="p-4">اصفهان - نظر</td>
                        <td class="p-4">
                        <span class="inline-flex px-3 py-1.5 rounded-lg bg-yellow-50 text-yellow-700 text-xs">

                        در انتظار بررسی

                        </span>
                        </td>
                        <td class="p-4">
    <div class="flex items-center gap-2">
        <button class="px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs hover:bg-green-100 transition">
            تأیید
        </button>

        <button class="px-3 py-1.5 rounded-lg bg-red-50 text-red-600 text-xs hover:bg-red-100 transition">
            رد
        </button>
    </div>
</td>
</tr>
<tr>
                        <td class="p-4">علی رضایی</td>
                        <td class="p-4">09123456789</td>
                        <td class="p-4">آموزشی</td>
                        <td class="p-4">مجموعه دانش‌گستر</td>
                        <td class="p-4">اصفهان - نظر</td>
                        <td class="p-4">
                        <span class="inline-flex px-3 py-1.5 rounded-lg bg-red-50 text-red-700 text-xs">

                        رد شده  

                        </span>
                        </td>
                        <td class="p-4">
   <span class="text-xs text-gray-400">
    بررسی شده
    </span>
</td>       
                     </tr>
<tr>
                        <td class="p-4">علی رضایی</td>
                        <td class="p-4">09123456789</td>
                        <td class="p-4">آموزشی</td>
                        <td class="p-4">مجموعه دانش‌گستر</td>
                        <td class="p-4">اصفهان - نظر</td>
                        <td class="p-4">
                        <span class="inline-flex px-3 py-1.5 rounded-lg bg-green-50 text-green-700 text-xs">

                         تایید شده  

                        </span>
                        </td>
                        <td class="p-4">
    <span class="text-xs text-gray-400">
    بررسی شده
    </span>
</td>       
                     </tr>
                    </tbody>

                </table>

            </div>

        </section>
    `;
}
