import { rooms, bookings } from "./data/data.js";

import {
    searchRooms,
    filterByCapacity
} from "./utils/roomUtils.js";

import {
    isRoomAvailable,
    createBooking
} from "./services/bookingService.js";

console.log("=== АУДИТОРИЯЛАРДЫ БРОНДАУ ЖҮЙЕСІ ===");


console.log("1. 301 аудиториясын іздеу:");

const searchResult = searchRooms(rooms, "301");
console.log(searchResult);


console.log("2. Сыйымдылығы 30-дан кем емес аудиториялар:");

const capacityResult = filterByCapacity(rooms, 30);
console.log(capacityResult);


console.log("3. Уақыт аралықтарын тексеру:");

const testBooking = {
    roomId: 1,
    studentName: "Alex",
    date: "2026-12-10",
    startTime: "09:30",
    endTime: "10:30"
};

console.log(
    "301, 09:30-10:30:",
    isRoomAvailable(bookings, testBooking)
);


console.log("4. Жаңа брондау:");

const booking1 = createBooking(rooms, bookings, {
    roomId: 1,
    studentName: "Beibarys",
    date: "2026-12-10",
    startTime: "11:30",
    endTime: "12:00"
});

console.log(booking1);


console.log("5. 405 аудиториясын брондау:");

const booking2 = createBooking(
    rooms,
    booking1.bookings,
    {
        roomId: 2,
        studentName: "Student",
        date: "2026-12-10",
        startTime: "10:00",
        endTime: "11:30"
    }
);

console.log(booking2);


console.log("6. Қате уақыт аралығы:");

const booking3 = createBooking(
    rooms,
    booking2.bookings,
    {
        roomId: 1,
        studentName: "Student",
        date: "2026-12-10",
        startTime: "11:00",
        endTime: "10:00"
    }
);

console.log(booking3);


console.log("7. 999 аудиториясын брондау:");

const booking4 = createBooking(
    rooms,
    booking2.bookings,
    {
        roomId: 999,
        studentName: "Student",
        date: "2026-12-10",
        startTime: "12:00",
        endTime: "13:00"
    }
);

console.log(booking4);

console.log("=== ТЕСТІЛЕУ АЯҚТАЛДЫ ===");