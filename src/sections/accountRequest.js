export function accountRequestSection() {
    return`

    <section class="flex flex-col gap-y-8">
    <form action="" class="grid grid-cols-2 gap-4 p-8 rounded-4xl border border-gray-300">

        <div class="flex flex-row">
            <input id="Name" name="Name" type="text" placeholder="نام و نام خانوادگی" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
        </div>
        <div class="flex flex-row">
            <input id="phone" name="phone" type="tel" placeholder="شماره تلفن" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none text-right">
        </div>
        <div class="flex flex-row">
            <input id="activityTitle" name="activityTitle" type="text" placeholder="حوزه فعالیت" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
        </div>
        <div class="flex flex-row">
            <input id="organizationName" name="organizationName" type="text" placeholder="نام مجموعه یا سازمان" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
        </div>

        <div class="col-span-2">

             <input id="address" name="address" type="text" placeholder="آدرس" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
         
        </div>

        <div class="col-span-2">

             <textarea id="description" name="description" type="text" placeholder="توضیحات" class="w-full h-32 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 pt-3 outline-none "></textarea>
         
        </div>

        <button type="submit" class="col-span-2 w-full h-16 bg-blue1 text-white font-pelak font-semibold text-[16px] rounded-2xl">
        ثبت درخواست
        </button>

        </form>

        <div class="flex flex-row justify-between items-center border border-gray-300 rounded-2xl px-8 py-5">

        <div class="flex flex-col gap-y-2">
        <h2 class="font-pelak font-semibold text-[16px]">وضعیت درخواست</h2>
        <p class="font-pelak font-normal text-sm">درخواست شما ثبت شد و در انتظار تایید مدیر است</p>
        
        </div>

        <div>
        <span class="bg-red-100 text-red-500 rounded-full px-4 py-1.5 font-pelak font-medium text-xs">درانتظار تایید</span>
        </div>

        </div>

    </section>
    
    `;
}