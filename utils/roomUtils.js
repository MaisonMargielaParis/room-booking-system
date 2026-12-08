export function searchRooms(rooms, query) {
    const search = String(query).toLowerCase();

    return rooms.filter(room =>
        room.name.toLowerCase().includes(search)
    );
}

export function filterByCapacity(rooms, minCapacity) {
    return rooms.filter(room =>
        room.capacity >= minCapacity
    );
}