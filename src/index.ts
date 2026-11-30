import { ERROR_MESSAGES } from "./asset/error-msg";

export function sayHello(name: unknown): string {
    if (typeof name !== "string"){
	    throw new Error(ERROR_MESSAGES.stringError);
    }
    return `Hello ${name.toUpperCase()}`;
}

/*try {
    console.log(sayHello(12));
} catch(error) {
    console.table({
        msg: error.message,
        dev: "Probably you're dumb af"
    })
}

console.log('This is executed'); */