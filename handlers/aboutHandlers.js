// module scaffolding
const handler = {};

handler.aboutHandler = (requestProperties, callback) => {
  callback(200, {
    message: "This is a about page url ",
  });
};

// export
module.exports = handler;
