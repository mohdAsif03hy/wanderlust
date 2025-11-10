class ExpressError extends Error {
    constructor(statusCode, message) {
        super(message); // Call the Error constructor
        this.statusCode = statusCode;

        // Optional: Maintain proper stack trace (only in V8 engines like Node.js)
        if (Error.captureStackTrace) {
            Error.captureStackTrace(this, ExpressError);
        }
    }
}

module.exports = ExpressError;
