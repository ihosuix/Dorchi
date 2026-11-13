export function accountInfoSection() {
    return`

    <section class="flex flex-col gap-y-8 rounded-4xl border border-gray-300 p-8">

      <div class="flex flex-row justify-between items-center">
        <h2 class="font-pelak font-semibold text-base">اطلاعات حساب کاربری</h2>
        <button type="button" class="h-14 w-[130px] font-pelak font-semibold text-xs bg-yellow rounded-2xl">تغییر اطلاعات</button>
      </div>

      <form action="" class="grid grid-cols-2 gap-x-4 gap-y-5">

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">نام و نام خانوادگی</label>
          <input type="text" name="" placeholder="ثبت نشده" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">نام کاربری</label>
          <input type="text" name="" placeholder="" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">شماره موبایل</label>
          <input type="text" name="" placeholder="ثبت نشده" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">ایمیل</label>
          <input type="text" name="" placeholder="ثبت نشده" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">نوع کاربر</label>
          <input type="text" name="" placeholder="ثبت نشده" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

        <div class="flex flex-col gap-y-2">

          <label for="" class="font-pelak text-sm">نام مجموعه-</label>
          <input type="text" name="" placeholder="ثبت نشده" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">

        </div>

      </form>

      <section class="flex flex-col gap-y-5">
        <h2 class="font-pelak font-semibold text-base">امنیت حساب</h2>
        <div class="border border-gray-300 rounded-2xl px-6 py-10 items-center">
          <a href="" class="flex flex-row justify-between items-center">
            <p class="font-pelak font-semibold text-sm">تغییر رمز عبور ، نام کاربری</p>
            <img src="../../public/pic/arrow-left.svg" alt="">
          </a>
        </div>
      </section>

    </section>
    
    `;
}