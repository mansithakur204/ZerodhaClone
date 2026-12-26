import "@testing-library/jest-dom";
import { TextDecoder, TextEncoder } from "util";

// React Router needs these and jsdom does not have them
global.TextEncoder = TextEncoder;
global.TextDecoder = TextDecoder;
