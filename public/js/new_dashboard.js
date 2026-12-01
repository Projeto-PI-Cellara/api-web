const USAR_MOCK = true;

// MOCKS
const slPorSetorMock = [
    { dthr_registro: "2026-11-29T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-11-28T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-11-27T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-11-26T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-11-25T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-11-24T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-11-23T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-11-22T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-11-21T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-11-20T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-11-19T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-11-18T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-11-17T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-11-16T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-11-15T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-11-14T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-11-13T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-11-12T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-11-11T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-11-10T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-11-09T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-11-08T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-11-07T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-11-06T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-11-05T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-11-04T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-11-03T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-11-02T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-11-01T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-10-31T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-10-30T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-10-29T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-10-28T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-10-27T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-10-26T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-10-25T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-10-24T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-10-23T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-10-22T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-10-21T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-10-20T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-10-19T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-10-18T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-10-17T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-10-16T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-10-15T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-10-14T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-10-13T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-10-12T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-10-11T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-10-10T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-10-09T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-10-08T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-10-07T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-10-06T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-10-05T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-10-04T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-10-03T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-10-02T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-10-01T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-09-30T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-09-29T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-09-28T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-09-27T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-09-26T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-09-25T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-09-24T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-09-23T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-09-22T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-09-21T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-09-20T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-09-19T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-09-18T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-09-17T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-09-16T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-09-15T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-09-14T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-09-13T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-09-12T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-09-11T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-09-10T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-09-09T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-09-08T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-09-07T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-09-06T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-09-05T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-09-04T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-09-03T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-09-02T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-09-01T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-08-31T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-08-30T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-08-29T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-08-28T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-08-27T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-08-26T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-08-25T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-08-24T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-08-23T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-08-22T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-08-21T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-08-20T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-08-19T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-08-18T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-08-17T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-08-16T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-08-15T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-08-14T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-08-13T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-08-12T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-08-11T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-08-10T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-08-09T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-08-08T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-08-07T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-08-06T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-08-05T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-08-04T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-08-03T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-08-02T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-08-01T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-07-31T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-07-30T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-07-29T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-07-28T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-07-27T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-07-26T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-07-25T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-07-24T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-07-23T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-07-22T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-07-21T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-07-20T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-07-19T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-07-18T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-07-17T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-07-16T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-07-15T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-07-14T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-07-13T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-07-12T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-07-11T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-07-10T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-07-09T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-07-08T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-07-07T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-07-06T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-07-05T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-07-04T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-07-03T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-07-02T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-07-01T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-06-30T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-06-29T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-06-28T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-06-27T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-06-26T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-06-25T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-06-24T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-06-23T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-06-22T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-06-21T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-06-20T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-06-19T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-06-18T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-06-17T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-06-16T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-06-15T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-06-14T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-06-13T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-06-12T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-06-11T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-06-10T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-06-09T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-06-08T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-06-07T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-06-06T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-06-05T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-06-04T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-06-03T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-06-02T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-06-01T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-05-31T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-05-30T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-05-29T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-05-28T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-05-27T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-05-26T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-05-25T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-05-24T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-05-23T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-05-22T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-05-21T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-05-20T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-05-19T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-05-18T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-05-17T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-05-16T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-05-15T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-05-14T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-05-13T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-05-12T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-05-11T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-05-10T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-05-09T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-05-08T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-05-07T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-05-06T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-05-05T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-05-04T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-05-03T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-05-02T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-05-01T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-04-30T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-04-29T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-04-28T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-04-27T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-04-26T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-04-25T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-04-24T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-04-23T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-04-22T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-04-21T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-04-20T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-04-19T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-04-18T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-04-17T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-04-16T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-04-15T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-04-14T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-04-13T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-04-12T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-04-11T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-04-10T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-04-09T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-04-08T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-04-07T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-04-06T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-04-05T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-04-04T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-04-03T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-04-02T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-04-01T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-03-31T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-03-30T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-03-29T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-03-28T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-03-27T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-03-26T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-03-25T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-03-24T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-03-23T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-03-22T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-03-21T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-03-20T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-03-19T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-03-18T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-03-17T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-03-16T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-03-15T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-03-14T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-03-13T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-03-12T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-03-11T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-03-10T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-03-09T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-03-08T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-03-07T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-03-06T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-03-05T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-03-04T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-03-03T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-03-02T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-03-01T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-02-28T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-02-27T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-02-26T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-02-25T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-02-24T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-02-23T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-02-22T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-02-21T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-02-20T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-02-19T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-02-18T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-02-17T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-02-16T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-02-15T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-02-14T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-02-13T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-02-12T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-02-11T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-02-10T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-02-09T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-02-08T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-02-07T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-02-06T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-02-05T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-02-04T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-02-03T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-02-02T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-02-01T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-01-31T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-01-30T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-01-29T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-01-28T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-01-27T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-01-26T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-01-25T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-01-24T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-01-23T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2026-01-22T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2026-01-21T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2026-01-20T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2026-01-19T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2026-01-18T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2026-01-17T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2026-01-16T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2026-01-15T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2026-01-14T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2026-01-13T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2026-01-12T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2026-01-11T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2026-01-10T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2026-01-09T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2026-01-08T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2026-01-07T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2026-01-06T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2026-01-05T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2026-01-04T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2026-01-03T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2026-01-02T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2026-01-01T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2025-12-31T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2025-12-30T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2025-12-29T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2025-12-28T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2025-12-27T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2025-12-26T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2025-12-25T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2025-12-24T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2025-12-23T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2025-12-22T00:00:00.000Z", valor: 1.2 },
    { dthr_registro: "2025-12-21T00:00:00.000Z", valor: 12.12 },
    { dthr_registro: "2025-12-20T00:00:00.000Z", valor: 11.6 },
    { dthr_registro: "2025-12-19T00:00:00.000Z", valor: 11.08 },
    { dthr_registro: "2025-12-18T00:00:00.000Z", valor: 10.56 },
    { dthr_registro: "2025-12-17T00:00:00.000Z", valor: 10.04 },
    { dthr_registro: "2025-12-16T00:00:00.000Z", valor: 9.52 },
    { dthr_registro: "2025-12-15T00:00:00.000Z", valor: 9 },
    { dthr_registro: "2025-12-14T00:00:00.000Z", valor: 8.48 },
    { dthr_registro: "2025-12-13T00:00:00.000Z", valor: 7.96 },
    { dthr_registro: "2025-12-12T00:00:00.000Z", valor: 7.44 },
    { dthr_registro: "2025-12-11T00:00:00.000Z", valor: 6.92 },
    { dthr_registro: "2025-12-10T00:00:00.000Z", valor: 6.4 },
    { dthr_registro: "2025-12-09T00:00:00.000Z", valor: 5.88 },
    { dthr_registro: "2025-12-08T00:00:00.000Z", valor: 5.36 },
    { dthr_registro: "2025-12-07T00:00:00.000Z", valor: 4.84 },
    { dthr_registro: "2025-12-06T00:00:00.000Z", valor: 4.32 },
    { dthr_registro: "2025-12-05T00:00:00.000Z", valor: 3.8 },
    { dthr_registro: "2025-12-04T00:00:00.000Z", valor: 3.28 },
    { dthr_registro: "2025-12-03T00:00:00.000Z", valor: 2.76 },
    { dthr_registro: "2025-12-02T00:00:00.000Z", valor: 2.24 },
    { dthr_registro: "2025-12-01T00:00:00.000Z", valor: 1.72 },
    { dthr_registro: "2025-11-30T00:00:00.000Z", valor: 1.2 }
];
const ultimoSlPorSetorMock = [
    { setor_nome: 'Setor A', valor: 4.5 },
    { setor_nome: 'Setor B', valor: 7.8 },
    { setor_nome: 'Setor C', valor: 9.6 },
    { setor_nome: 'Setor D', valor: 3.0 },
    { setor_nome: 'Setor E', valor: 14.6 }
];

const alertaPorSl = [
    { setor_nome: 'A', alerta: 'atenção' },
    { setor_nome: 'B', alerta: 'atenção' },
    { setor_nome: 'C', alerta: 'atenção' },
    { setor_nome: 'E', alerta: 'crítico' },
    { setor_nome: 'B', alerta: 'crítico' },
    { setor_nome: 'A', alerta: 'atenção' },
    { setor_nome: 'B', alerta: 'atenção' },
    { setor_nome: 'C', alerta: 'atenção' },
    { setor_nome: 'C', alerta: 'atenção' },
    { setor_nome: 'E', alerta: 'crítico' },
    { setor_nome: 'B', alerta: 'crítico' },
    { setor_nome: 'A', alerta: 'atenção' },
    { setor_nome: 'A', alerta: 'atenção' },
    { setor_nome: 'A', alerta: 'crítico' },
    { setor_nome: 'A', alerta: 'atenção' },
    { setor_nome: 'A', alerta: 'atenção' }
];

function labelMesData(data) {
    if (data.getUTCDate() === 1) {
        if (data.getUTCMonth() === 0) {
            return 'jan';
        } else if (data.getUTCMonth() === 1) {
            return 'fev';
        } else if (data.getUTCMonth() === 2) {
            return 'mar';
        } else if (data.getUTCMonth() === 3) {
            return 'abr';
        } else if (data.getUTCMonth() === 4) {
            return 'mai';
        } else if (data.getUTCMonth() === 5) {
            return 'jun';
        } else if (data.getUTCMonth() === 6) {
            return 'jul';
        } else if (data.getUTCMonth() === 7) {
            return 'ago';
        } else if (data.getUTCMonth() === 8) {
            return 'set';
        } else if (data.getUTCMonth() === 9) {
            return 'out';
        } else if (data.getUTCMonth() === 10) {
            return 'nov';
        } else if (data.getUTCMonth() === 11) {
            return 'dez';
        }
    }
    return ``
}

// function obterDados() {
//     // Alertas
//     fetch("/setores")
//         .then(resposta => {
//             if (!resposta.ok) {
//                 throw new Error("Erro ao buscar setores: " + resposta.status);
//             }
//             return resposta.json();
//         })
//         .then(resposta => {
//             renderizarAlerta(resposta)
//         })
//         .catch(erro => {
//             console.error(erro.message);
//             cont.innerHTML = "<p>Não foi possível carregar os alertas.</p>";
//         });
// }

let grafSlPorSetor
function plotarSlPorSetor() {
    const labels = [];
    const data = [];

    for (let i = slPorSetorMock.length - 1; i >= 0; i--) {
        const soilingLoss = slPorSetorMock[i];

        const dthrRegistro = new Date(soilingLoss.dthr_registro)

        const label = labelMesData(dthrRegistro)

        labels.push(label);
        data.push(soilingLoss.valor);
    }

    grafSlPorSetor = new Chart(graf_sl_por_setor.getContext('2d'), {
        type: 'line',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Soiling Loss (%)',
                    data: data,
                    fill: false,
                    borderColor: 'rgba(30, 58, 138, 1)',
                    tension: 0.1,
                    pointRadius: 0
                },
                {
                    label: "Limite 10%",
                    data: labels.map(() => 10),
                    borderColor: '#f59e0b',
                    borderWidth: 2,
                    pointRadius: 0
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                x: {
                    ticks: {
                        autoSkip: false
                    }
                },
                y: {
                    beginAtZero: true,
                    max: 15,
                    ticks: {
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                }
            }
        }
    });

    atualizarSlPorSetor(slPorSetorMock)
}

let graficoBarras
function plotarUltimoSlPorSetor() {
    const labels = [];
    const data = [];
    const backgroundColor = [];

    for (let i = 0; i < ultimoSlPorSetorMock.length; i++) {
        const soilingLoss = ultimoSlPorSetorMock[i];

        labels.push(soilingLoss.setor_nome);
        data.push(soilingLoss.valor);

        if (soilingLoss.valor > 10) {
            backgroundColor.push('rgba(239, 68, 68, 0.9)');
        } else {
            backgroundColor.push('rgba(54, 90, 215, 0.85)');
        }
    }

    graficoBarras = new Chart(graf_ultimo_sl_por_setor.getContext('2d'), {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    type: 'bar',
                    label: 'Bloqueamento Atual (%)',
                    data: data,
                    backgroundColor: backgroundColor,
                    borderRadius: 4,
                    barThickness: 45
                }
            ]
        },
        options: {
            responsive: true,
            plugins: {
                legend: {
                    display: false
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 15,
                    ticks: {
                        callback: function (value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        display: false
                    }
                }
            }
        }
    });
}

function plotarAlertasPorSetor() {
    const classificacao = [
        {
            nivel: "crítico",
            limite: 10,
            classe: "critico",
            imagem: "./assets/icons/Ícone Circular de Cancelar Rosa.png",
            mensagem: "Limpeza urgente no"
        },
        {
            nivel: "atenção",
            limite: 5,
            classe: "atencao",
            imagem: "./assets/icons/icone-alerta.png",
            mensagem: "Sujeira acumulada no"
        }
    ];

    // const cont = document.getElementById('cont');
    let divAlerta = "";
    for (let i = 0; i < alertaPorSl.length; i++) {
        const soilingLoss = alertaPorSl[i];
        const alerta = soilingLoss.alerta;

        let alertaClassificado
        for (let i = 0; i < classificacao.length; i++) {
            if (alerta == classificacao[i].nivel) {
                alertaClassificado = classificacao[i];
            }
        }

        divAlerta += `
                <div class="alerta ${alertaClassificado.classe}">
                    <img src="${alertaClassificado.imagem}" alt="${alertaClassificado.alerta}">
                    <div>
                        <strong>${alertaClassificado.nivel.toUpperCase()}</strong><br>
                        ${alertaClassificado.mensagem} <strong>setor ${soilingLoss.setor_nome}.</strong>
                    </div>
                </div>
                `;
    }

    cont.innerHTML = divAlerta || "<p>Nenhum alerta no momento.</p>";
}

plotarSlPorSetor()
plotarUltimoSlPorSetor()
plotarAlertasPorSetor()

// Mocka o dat-acqu-ino <----------- remova depois da integração com o banco!
function gerarProximoRegistroMock() {
    const ultimo = slPorSetorMock[0];

    const proximaData = new Date(ultimo.dthr_registro);
    proximaData.setUTCDate(proximaData.getUTCDate() + 1);

    let proximoValor = Number((ultimo.valor + 0.52).toFixed(2))
    if (proximoValor > 12.12) proximoValor = 1.2;

    slPorSetorMock.unshift({
        dthr_registro: proximaData.toISOString(),
        valor: proximoValor
    });
    slPorSetorMock.pop();

    return [...slPorSetorMock]
}

// Essa função praticamente já tem um fetch feito! Basta descomentar as linhas e remover a linha que mocka o fetch!
function atualizarSlPorSetor(slAntigos) {
    // fetch(`/soilingLoss/listar/slPorSetor`, { cache: 'no-store' }).then(function (response) {
    //     if (response.ok) {
    //         response.json().then(function (slNovos) {
    const slNovos = gerarProximoRegistroMock(); // Mocka o fetch <----------- remova depois da integração com o banco!

    const novoSl = slNovos[0];
    const ultimoSl = slAntigos[0];

    console.log(novoSl)
    console.log(ultimoSl)

    // Compara se o último dado do fetch é igual ao último registro do gráfico
    if (novoSl.dthr_registro != ultimoSl.dthr_registro) {
        const labels = grafSlPorSetor.data.labels;
        const data = grafSlPorSetor.data.datasets[0].data;

        const dthrRegistro = new Date(novoSl.dthr_registro)

        labels.shift();
        labels.push(labelMesData(dthrRegistro));

        data.shift();
        data.push(novoSl.valor);

        grafSlPorSetor.update();
    }
    //      });
    //     }

    setTimeout(() => atualizarSlPorSetor(slNovos), 2000);
    // })
    //     .catch(function (error) {
    //         console.error(`Erro na obtenção dos dados p/ gráfico: ${error.message}`);
    //     });
}