export function createEventSection() {
    return`

     <section class="flex flex-col gap-y-8">

        <div class=" flex flex-col pt-8 gap-y-2">
          <h2 class="font-pelak font-bold text-[16px]">ایجاد دوره یا رویداد</h2>
          <p class="font-pelak font-medium text-sm text-gray-400">اطلاعات برنامه جدید را تکمیل کنید</p>
        </div>

        <form action="" class="flex flex-col gap-y-8 p-8 rounded-4xl border border-gray-300">

          <section>
            <h2 class="font-pelak font-semibold text-[16px] pb-8">اطلاعات اصلی برنامه</h2>
            <div class="grid grid-cols-2 gap-x-4 gap-y-5">

            
            <div class="col-span-2">
              <input type="text" name="" id="" placeholder="عنوان برنامه" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>
            
            <div>
              <select name="" id="" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-gray-300 text-xs px-6 outline-none">
                <option value="">نوع برنامه</option>
                <option value="" class="text-black">رویداد</option>
                <option value="" class="text-black">دوره</option>
              </select>
            </div>

            <div>
              <select name="" id="" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-gray-300 text-xs px-6 outline-none">
                <option value="">انتخاب دسته بندی</option>
              </select>            
            </div>

            <div class="col-span-2">
              <textarea name="" id="" placeholder="توضیحات برنامه" class="w-full h-32 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 pt-3 outline-none"></textarea>
            </div>

            </div>
          </section>

          <section>
            <h2 class="font-pelak font-semibold text-[16px] pb-8">زمان و مکان برگزاری</h2>
            <div class="grid grid-cols-2 gap-x-4 gap-y-5">
            
            <div>
              <input type="text" name="" id="event-date" placeholder="تاریخ برگزاری" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div>
                <input type="text" name="" id="event-time" placeholder="ساعت برگزاری" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div class="">
              <select name="" id="" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-gray-300 text-xs px-6 outline-none">
                <option value="">روش برگزاری</option>
                <option value="" class="text-black">حضوری</option>
                <option value="" class="text-black">آنلاین</option>
              </select>
            </div>

            <div>
              <input type="text" name="" id="course-end-date" placeholder="تاریخ اتمام دوره" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div class="col-span-2">
              <input type="text" name="" id="" placeholder="آدرس شبکه های اجتماعی برگزار کننده جهت هماهنگی" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            </div>
          </section>

          <section>
            <h2 class="font-pelak font-semibold text-[16px] pb-8">اطلاعات ثبت نام و رزرو</h2>
            <div class="grid grid-cols-2 gap-x-4 gap-y-5">
            
            <div>
               <input type="number" name="" id="" placeholder="ظرفیت شرکت کنندگان" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div>
               <input type="number" name="" id="" placeholder="هزینه ثبت نام به تومان (درصورت رایگان بودن این فیلد را خالی بگذارید)" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>
            
             <div>
              <input type="text" name="" id="registration-start-date" placeholder="تاریخ شروع ثبت نام" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            <div>
              <input type="text" name="" id="registration-end-date" placeholder="تاریخ پایان ثبت نام" class="w-full h-16 border border-gray-300 rounded-2xl font-pelak font-normal text-xs px-6 outline-none">
            </div>

            </div>
          </section>

          <button class="col-span-2 w-full h-16 bg-blue1 text-white font-pelak font-semibold text-[16px] rounded-2xl">ثبت</button>

         

        </form>

      </section>

    
    `;
}
export function initCreateEventDatepickers() {

    const dateFields = [

        '#event-date',

        '#course-end-date',

        '#registration-start-date',

        '#registration-end-date'

    ];

    dateFields.forEach(selector => {

        new AzarDatepicker({

            selector: selector,

            calendar: 'jalali',

            mode: 'date',

            inputFormat: 'YYYY/MM/DD',

            outputFormat: 'YYYY/MM/DD',

            closeOnSelect: true,

            autoLoad: false

        });

    });

    new AzarDatepicker({

        selector: '#event-time',

        mode: 'time',

        inputFormat: 'HH:mm',

        outputFormat: 'HH:mm',

        autoLoad: false

    });

}