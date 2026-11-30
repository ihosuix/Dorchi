function escapeHTML(value) {
    return String(value ?? "").replace(/[&<>"']/g, (char) => {
        const entities = {
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#039;"
        };

        return entities[char];
    });
}

function formatDate(date) {
    if (!date) return "تاریخ نامشخص";

    const parsedDate = new Date(`${date}T00:00:00`);

    if (Number.isNaN(parsedDate.getTime())) {
        return escapeHTML(date);
    }

    return parsedDate.toLocaleDateString("fa-IR", {
        weekday: "long",
        year: "numeric",
        month: "long",
        day: "numeric"
    });
}

function formatTime(time) {
    if (!time) return "";

    return String(time).slice(0, 5);
}

function getRemainingText(date) {
    if (!date) return "زمان نامشخص";

    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const target = new Date(`${date}T00:00:00`);

    if (Number.isNaN(target.getTime())) {
        return "زمان نامشخص";
    }

    const difference = Math.ceil(
        (target - today) / (1000 * 60 * 60 * 24)
    );

    if (difference < 0) {
        return "شروع شده";
    }

    if (difference === 0) {
        return "شروع امروز";
    }

    return `${difference} روز تا شروع`;
}

export function eventcard(program) {

    const id = encodeURIComponent(program.id);

    const detailsUrl = `/src/pages/program-details.html?id=${id}`;
    const reservationUrl = `/src/pages/reservation.html?id=${id}`;

    const title = escapeHTML(program.title);
    const date = formatDate(program.start_date);
    const time = formatTime(program.start_time);
    const remaining = escapeHTML(getRemainingText(program.start_date));

    const dateText = time
        ? `${date} | ساعت ${escapeHTML(time)}`
        : date;

    return `
        <div class="relative bg-blue2 rounded-[20px] px-16 py-8 flex justify-between items-center">

            <span class="absolute w-6 h-10 bg-white top-1/2 -translate-y-1/2 border border-dashed border-r-0 border-blue1 right-0 rounded-l-full"></span>

            <span class="absolute w-6 h-10 bg-white top-1/2 -translate-y-1/2 border border-dashed border-l-0 border-blue1 left-0 rounded-r-full"></span>

            <div class="flex flex-col gap-y-3">

                <span class="flex flex-row items-center gap-x-1 bg-blue1 rounded-[10px] px-2.5 py-2 w-fit">

                    <p class="font-pelak font-normal text-[10px] text-white">
                        ${remaining}
                    </p>

                    <img
                        class="h-2.5 w-2.5"
                        src="/public/pic/timer.png"
                        alt="زمان"
                    >

                </span>

                <div class="flex flex-col gap-y-2">

                    <h2 class="font-pelak font-bold text-xl">
                        ${title}
                    </h2>

                    <p class="font-pelak font-medium text-[16px] text-gray-600">
                        ${dateText}
                    </p>

                </div>

            </div>

            <div class="flex flex-row items-center gap-x-2">

                <a
                    class="w-32 h-14 font-pelak font-semibold text-xs px-6 py-5 text-center"
                    href="${detailsUrl}"
                >
                    جزئیات
                </a>

                <a
                    class="w-32 h-14 bg-yellow rounded-2xl font-pelak font-semibold text-xs flex items-center justify-center"
                    href="${reservationUrl}"
                >
                    ثبت‌نام
                </a>

            </div>

        </div>
    `;
}