export function isRoomAvailable(bookings, candidate) {
    const candidateStart = candidate.startTime;
    const candidateEnd = candidate.endTime;

    for (const booking of bookings) {
        if (
            booking.roomId === candidate.roomId &&
            booking.date === candidate.date
        ) {
            const overlap =
                candidateStart < booking.endTime &&
                candidateEnd > booking.startTime;

            if (overlap) {
                return false;
            }
        }
    }

    return true;
}

export function createBooking(rooms, bookings, candidate) {
    const roomExists = rooms.some(
        room => room.id === candidate.roomId
    );

    if (!roomExists) {
        return {
            success: false,
            bookings,
            error: "Аудитория табылмады"
        };
    }

    if (
        !candidate.studentName ||
        !candidate.date ||
        !candidate.startTime ||
        !candidate.endTime
    ) {
        return {
            success: false,
            bookings,
            error: "Мәліметтер толық емес"
        };
    }

    if (candidate.startTime >= candidate.endTime) {
        return {
            success: false,
            bookings,
            error: "Уақыт аралығы дұрыс емес"
        };
    }

    if (!isRoomAvailable(bookings, candidate)) {
        return {
            success: false,
            bookings,
            error: "Аудитория бұл уақытта бос емес"
        };
    }

    const newBooking = {
        id: Math.max(0, ...bookings.map(b => b.id)) + 1,
        ...candidate
    };

    return {
        success: true,
        bookings: [...bookings, newBooking],
        error: null
    };
}