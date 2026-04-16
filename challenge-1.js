function sortUsersByStatus(users) {
    let result = {
      online: [],
      offline: [],
      away: []
    }

    users.forEach(user => {
      if (user.status === "offline") {
        result.offline.push(user.username);
      } else {
        if (user.lastActivity <= 10) {
          result.online.push(user.username);
        } else {
          result.away.push(user.username);
        }
      }
    });
    return result;
  }

const users = 
[
    {
        username: 'David',
        status: 'online',
        lastActivity: 10
    },
    {
        username: 'Lucy',
        status: 'offline',
        lastActivity: 22
    },
    {
        username: 'Bob',
        status: 'online',
        lastActivity: 104
    }
]

console.log(sortUsersByStatus(users));
