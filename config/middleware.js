'use strict';

module.exports = ({ env }) => ({
  settings: {
    cors: {
      enabled: true,
      origin: [
        'https://blackeaglegroup.co.za',
        'https://www.blackeaglegroup.co.za',
        'http://localhost:5173',
      ],
    },
  },
});
