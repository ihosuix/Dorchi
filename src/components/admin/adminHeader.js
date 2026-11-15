export function adminHeader() {
    return`
    
    <header>
        <div class="flex flex-row justify-between items-center px-6 w-full h-[88px] rounded-2xl bg-blue2">
            <div class="flex flex-row justify-start items-start gap-x-4"> 
                <div class="flex flex-row items-center gap-x-2">
                <img src="../../public/pic/profile2.png" alt="" class="h-14">
                <div class="flex flex-col gap-y-2">
                    <h2 class="font-pelak font-semibold text-sm">نگار حق دوست</h2>
                    <p class="font-pelak font-medium text-xs text-gray-500">مدیر سایت</p>
                </div>
                </div>
                
            </div>
            <div class="flex flex-row gap-x-4">
                <img src="../../public/pic/setting-2.svg" alt="" class="h-6">
            </div>
        </div>
    </header>

    `;
}