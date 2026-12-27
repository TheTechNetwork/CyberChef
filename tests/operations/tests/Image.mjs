/**
 * Image operation tests.
 *
 * @author tlwr [toby@toby.codes]
 * @author Ge0rg3 [georgeomnet+cyberchef@gmail.com]
 * @author n1474335 [n1474335@gmail.com]
 *
 * @copyright Crown Copyright 2019
 * @license Apache-2.0
 */
import TestRegister from "../../lib/TestRegister.mjs";
import { GIF_ANIMATED_HEX, PNG_HEX, JPG_B64, EXIF_JPG_HEX, NO_EXIF_JPG_HEX } from "../../samples/Images.mjs";

TestRegister.addTests([
    {
        name: "Render Image: nothing",
        input: "",
        expectedOutput: "",
        recipeConfig: [
            { op: "Render Image", args: ["Raw"] }
        ]
    },
    {
        name: "Render Image: raw gif",
        input: GIF_ANIMATED_HEX,
        expectedOutput: "<img src='data:image/gif;base64,R0lGODlhDwAPALMLAEJCQv/nAP/vAP/OAAAAAP+1AP+cAP//lP//EP//xv//7////wAAAAAAAAAAAAAAACH/C05FVFNDQVBFMi4wAwEAAAAh+QQFMgALACwAAAAADwAPAAAEWnBJCWqdeFWVzhkXBnAIEgTCYAAT0J3oma7UERCEgOIp65o4GU9VOZgESFRyUCjGYjoUs3J86nRTwEBAkHkJRM22q+QOQJQzFxcMp8/wgrsFKNgLK1aGYtFPIgAh+QQFCgALACwDAAkACQABAAAEBTBIMWUEACH5BAUKAAsALAQACgAHAAEAAAQFMKw5QwQAIfkEBQoACwAsBAAEAAcAAQAABAVQBClDBAAh+QQFCgALACwDAAQACQACAAAECjAQIoKYV1xZSQQAIfkEBQoACwAsAwAEAAkAAgAABAkwCEkpIUFeEQEAIfkEBTIACwAsBAAEAAcAAQAABAWQkEVlBAAh+QQFGQALACwDAAQACAACAAAECZCssJYMUtQbAQAh+QQFGQALACwDAAQACQACAAAECTAIQmSgEotJIgAh+QQFCgALACwEAAQACAACAAAECXAFseoksmIRAQAh+QQFCgALACwDAAQACQACAAAECjAQIoKYV1xZSQQAIfkEBQoACwAsAwAEAAkAAgAABAkwCEkpIUFeEQEAIfkEBTIACwAsBAAEAAcAAQAABAWQkEVlBAAh+QQFGQALACwEAAMABwADAAAECpCQRSW9VIgrQgQAIfkEBRkACwAsAwADAAgAAgAABAmQrLCWFJLaGQEAIfkEBRkACwAsAwADAAkAAgAABArwBEJEmCQIqnEEACH5BAUZAAsALAUAAwAHAAMAAAQKMIRFxaCYEoJ3BAAh+QQFHgALACwEAAQACAACAAAECZAssZYUMtQbAQAh+QQFCgALACwEAAoABwABAAAEBZCsOUkEACH5BAUKAAsALAMACQAJAAEAAAQFkKxJF4kAOw=='>",
        recipeConfig: [
            { op: "From Hex", args: ["Space"] },
            { op: "Render Image", args: ["Raw"] }
        ]
    },
    {
        name: "Render Image: hex png",
        input: PNG_HEX,
        expectedOutput: "<img src='data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAACAAAAAgCAYAAABzenr0AAAABmJLR0QA/wD/AP+gvaeTAAAACXBIWXMAAA3XAAAN1wFCKJt4AAAFGElEQVRYw8VXXWwUVRT+7szszKzb3bbglqXbzbbQbYDQYJBGbWlTRUq1KtCmVYmECsHQKjE8mJrwYoIPpmIQEw2aaLA2PDRhATVpCxiLcYPBP0RQbIEVulNatt3SYX9mf2auD7QVlt3uLq3xPE3mnnvPd8/5zs8luD9hOzs7l1sslvJQKMR6PJ4fWlpafgWgAWAA0MnvlELSNEimDt65c6dpx44dB3JychplWUYgEGAAUFmWvxofHz9nNpvrwuHw72vXrt0KQJ0tAOJ0Oh8pKSlpFQRhmaZpAQB6o9FYBgATExPaJAAAAKWUEkKIqqq3Kisr7R0dHY+Lojhvw4YNnyXzyEwAiMvlai0sLNxHCNElUogHcKcoijIoCIIVADwez9aNGzd+nkiPS2bd6XSustvtSY2nElEUbVOO0bTkdGCS3d7hcLQwDKPDLCUcDt/YvHnz0WTeTgaAEQRheUoCEZKSxIIgLDh+/PhvPT09exOBSBYCSilV5iqLRFG0q6r62OSF1XQ8oAUCgVNpnE3TDIMUCoV+TJQJyQCgu7v7w2g0OjSjdUppOhxYt27d8tra2l2JACcFsHv37uEzZ848qyhK/2xIKAhCXmdn5wvJ6gAz0+bGxsZf1qxZU6FpWjRTw6FQyE0pVSmlmqZpkUzTcFrcbreSbqynRFXVYFVV1cMDAwP1kiS9Ul9ffzCZLof/QDRNUyilyqZNm75MpcvgfxZmrlItrkCl3Y7TCUHI5XJ9YzQan4pfGBoawvDwcCICngIQnSsAuuLiYgfLsvcs8DyPnJycRBxYDIBNxwszAli2wCC+uHrJq+y1n4sIc3e09PMKaLbeSCVJopIk3bUWi8Uc1dXVT/b19XXPppYz7euXHHji0ZXbBV53z7ai6q24FuW1n/r7GafTCVVV46tkNBqNlvb29v51XyR8adVCq9nAvTxw+QpijDD9X1ZULFxVD8ODdgBAbm4uyp4uQzg3/O/AyLLgef57n8/nq6mpKWYTxS9VCErMhkoCcBOyjIKKLTDoBby+Zw+sS1dA9akoWxjGoNtNqMGA/cb9sDXYUMVVoXSkFIQQuFyucpPJdEKn05U2NDQ0d3V1fZG2B1oqbEXWbOGDaSWGhd5kRlnZavRf+ANF+fkIyTKCExPE7/djm20bBoODWCQsgtlshiiKvlgs5uZ5fgUhhHAcl5eRB5bmGXaxDJkf/397UxO2NzVB1TQEJtNvdHQU5cZylGeVA6HpBjTm9XrbrFbrsUAg8OmhQ4fez4QDjI4jK1O0WIjcbexjY2OJ0pDJyspaPQmmoqampigTAFTTMJKixSJyu+RRWZYRPxYoirLIZDK9AQAcxy21WCyvZRIC6vVHPn6A168nBAnZyzIMDGYzHKWlYCwWJBgNSSQSOSvL8ttGo/E5SZL2ZcSBt3ovn3jnGUdrXhb/LgDTHa6FJMsw6PVgOQ7nLl4kPX19NBaLwWAwqHV1dSzLsgQAotHot0eOHDkM4PD9VEL65tcDnzQ9ZDlWNF9fy/H6/QCyGYaBRa/HjUuXEBobgzoyQm02G83Pz4fNZmOnpmSe5wclSXpvrt6G5MLJk88XFxbu5XU6650Lf16/rl32epm4YWTo5s2brc3NzcfSeuWmo/RRR8d5TdMOLlm8+JbA84Ucy+YCwKjfT8eDQTJp2BMMBvedPn16S1tb29m0W3fGAwTD8N91dS2zFxSs+Nvny77i9fr9fv/59vb2s1evXo1ket4/oXgLrXNMZZcAAAAASUVORK5CYII='>",
        recipeConfig: [
            { op: "Render Image", args: ["Hex"] }
        ]
    },
    {
        name: "Render Image: base64 jpg",
        input: JPG_B64,
        expectedOutput: "<img src='data:image/jpeg;base64,/9j/4AAQSkZJRgABAQAAAQABAAD/2wCEAAMCAgMCAgMDAwMEAwMEBQgFBQQEBQoHBwYIDAoMDAsKCwsNDhIQDQ4RDgsLEBYQERMUFRUVDA8XGBYUGBIUFRQBAwQEBQQFCQUFCRQNCw0UFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQUFBQVFBQUFBQUFP/AABEIACAAIAMBEQACEQEDEQH/xAAbAAACAQUAAAAAAAAAAAAAAAAGBwkAAQIDCP/EAC4QAAIBAwIFAQcFAQAAAAAAAAECAwQFEQYSAAcIITFxIjJBQlJhwQkUFSORE//EABwBAAEFAQEBAAAAAAAAAAAAAAYAAgQFBwgDAf/EADARAAECBAQEBAYDAQAAAAAAAAECEQMEBSEABhIxQVFhoRMicZEUMnKBwdEVUrFC/9oADAMBAAIRAxEAPwCTPU+qDZ3jo6REnuUy71WQ4SJPG98d8Z7ADuT6EgSrlc/jiJaWAVHUHAPypG2pTXZ7AC6i4BDEi3kZETAMWKWQOW5PIfk8PYYDqif9y264XKrrZD5AnaGMeiIQMeuT9+M0jTJjHVOzK4iuiihP2SggN9Wo8ycESEaA0CGlI9AT7qfsw6YqmnFMwe33GropB4BnaaM+qOSP8wfvw6BM+CrVJTC4avqUtP3SsqDemk8iMJadYaPDSoegB90sfd/TBjpjU5u7yUdWiQ3GJd5EZ9iVPG9M98Z7EHuCR5yCdJolc/kSZaZATHSHt8qhtqS92exBukkAkggkdnpES4EWEXQbX3B5H8Hj7jEX/Vf1Xc3eTHUPqakm1HHTaZuGysskcNrp3V6YFoiju6FiyMhBAb5g3beBxT02VpmY/iJxST4mtSVeYuyCUp9BpD8nKuL4kzMSZp5hwQfKACLc7nv2bA5yz/UZ1fe9W2qyXOwUurDcqlKSCOywtR1gduynEkjRP385MQUZJOBwPZgyZLS8pEnJeaMMIDnXdLDqkBQ6WUSbAYnSFYiLiphRIYU9rWPe3cYy5m/qPatseqbrZLVp2k0q9tqWpJ0vkbVlWXXs3sxSLHH38ENKGGCDgjhZfyZLx5WHOTE0YgWHGiyWO11Ak9bJI2wp+sRERFQocPS1r3PYt3OC3pD6sObHO/n3Z6c32kk0xakasu8clrjT+pmWJY43UBgzFye5IxGx77cG6q0tTsufDTUMHxPESlPm4KISt+mk++nESUiTFQ8SEW06STbiLjv2fD16oemzTvO6WosGpoqilnt9VJNb7nQsq1FOshDEKWBBVht3KQQdo8FQRhs1WqpkrME1Dl2YqJ0lylSVEqSeFwDuNi4uHwZiVlqvIwlxN2FxuCLH/MKrp46NNBcnNe19xpbpcNRaqtka7P5IIgpI5lYCWONQM7gJE3kkZWRRghuPLMmdatXpFEGIhMOCs/8ALnUUnYknhYt1BNmxHkaXLSMXxASVDnwxr6jOjHQnN3Xdtu1XdblpzUt4YwN/GxrKlX/yiLGSRCp27URUMmQuTGpyzLl2Wc7VWhyS5eGhMSDDv5nGnUWYF7uS+lifmOwOPk9S5aejeIVFKjy44anS50zac5HVEVj00tVV1Nyqopbhcq5w086xkkA7QFVVBfCgfMckk54fArdTztX5SFMABIUCEpcBKQQpR4lyE7k8hbEn4SWpEjFWjdtzxOw7nHXWt9DQ6qRJ4isNwhG1JG911+lvwfhk8bpnLJ0LM0IRYJCJhAYE7Ef1VxZ9jdr2L4B6XVFSBKFXQe3UYTuqeVUFynhe8Wab93TKyQV9M0kM8KtjcI6iIh1DbVyFYZ2jPgcczR6RXqEtUGLLrAO/l1oLbHZSD0e4fg+DFM3LzI1IWPdj+8W0vyop7dUyy2izVD1s6CKW4VcktRUSICSqvUTMzlQSSFLYGTgcKBSa9XFJgwZdZHDyaEDrslAPc9cJU1Ly3mWse7n94cWiNCxaWR6iVlmuEq7WdfdRfpX8n44HHS+TMmw8swjGjELmFhiRskf1TxZ9zZ7WDYD6pVVT5CE2QO55nH//2Q=='>",
        recipeConfig: [
            { op: "Render Image", args: ["Base64"] }
        ]
    },
    {
        name: "Generate Image: empty mode",
        input: "",
        expectedOutput: "Mode cannot be empty.",
        recipeConfig: [
            {
                op: "Generate Image",
                args: ["", 8, 64]
            }
        ]
    },
    {
        name: "Extract EXIF: nothing",
        input: "",
        expectedOutput: "Found 0 tags.\n",
        recipeConfig: [
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Extract EXIF: hello world text (error)",
        input: "hello world",
        expectedOutput: "Could not extract EXIF data from image: Error: Invalid JPEG section offset",
        recipeConfig: [
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Extract EXIF: meerkat jpeg",
        input: EXIF_JPG_HEX,
        expectedOutput: [
            "Found 28 tags.",
            "",
            "Make: SONY",
            "Model: DSC-H5",
            "XResolution: 70",
            "YResolution: 70",
            "ResolutionUnit: 2",
            "Software: Pictomio 1.2.31.0",
            "ModifyDate: 1278286273",
            "ExposureTime: 0.008",
            "FNumber: 3.7",
            "ExposureProgram: 3",
            "ISO: 200",
            "DateTimeOriginal: 1220275486",
            "CreateDate: 1220275486",
            "ShutterSpeedValue: 6.965784",
            "ApertureValue: 3.775051",
            "ExposureCompensation: 0.3",
            "MaxApertureValue: 3",
            "MeteringMode: 5",
            "LightSource: 10",
            "Flash: 16",
            "FocalLength: 72",
            "CustomRendered: 0",
            "ExposureMode: 1",
            "WhiteBalance: 1",
            "SceneCaptureType: 0",
            "Contrast: 0",
            "Saturation: 0",
            "Sharpness: 0",
        ].join("\n"),
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Extract EXIF: avatar jpeg",
        input: NO_EXIF_JPG_HEX,
        expectedOutput: "Found 0 tags.\n",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Remove EXIF: hello world text (error)",
        input: "hello world",
        expectedOutput: "Could not remove EXIF data from image: Given data is not jpeg.",
        recipeConfig: [
            {
                op: "Remove EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Remove EXIF: meerkat jpeg (has EXIF)",
        input: EXIF_JPG_HEX,
        expectedOutput: "Found 0 tags.\n",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Remove EXIF",
                args: [],
            },
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Extract EXIF: avatar jpeg (has no EXIF)",
        input: NO_EXIF_JPG_HEX,
        expectedOutput: "Found 0 tags.\n",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Remove EXIF",
                args: [],
            },
            {
                op: "Extract EXIF",
                args: [],
            },
        ],
    },
    {
        name: "Extract RGBA",
        input: "424d460400000000000036040000280000000400000004000000010008000000000010000000120b0000120b0000000100000001000000c8000000cf000000d7000000df000000e7000000ef000000f7000000ff000083000000ac000000d5000000ff000000000083000000ac000000d5000000ff000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000f070d05030b01090c040e060008020a",
        expectedOutput: "0 200 0 0 0 131 0 215 0 0 0 213 131 0 0 0 231 0 213 0 0 0 247 0 0 223 0 0 0 255 0 207 0 0 0 172 255 0 0 0 255 0 172 0 0 0 239 0",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Extract RGBA",
                args: [" ", false]
            }
        ]
    },
    {
        name: "Extract LSB",
        input: PNG_HEX,
        expectedOutput: "000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000000240000000000000000000000208000000000000000000008000000000000000000000000248000000200240000000208908000000200240000000200821000000200240000000061249000000240000000000209b69000001a49b00000000a204a1200001a49b00000009800414000001a49b0000000035db6c00000094924000000086dffc20000df6dec8000001e10014a0000df6dec800002564924b00000df6dec80000009a6db20000007edb4124804177fffba0002fffff69249044e0924bc4002fffff6924905fb2db6d04002fffff692490416d2490040001bfffcc92030dbffffdc00037fffffdb6d302c6db6d700037fffffdb6d327eb6db6148037fffffdb6d30db4000014800dffffeb6d9aefffffff640",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Extract LSB",
                args: ["B", "G", "A", "", "Column", 2]
            },
            {
                op: "To Hex",
                args: ["None"]
            }
        ]
    },
    {
        name: "View Bit Plane",
        input: PNG_HEX,
        expectedOutput: "89504e470d0a1a0a0000000d49484452000000200000002001000000005b0147590000007949444154780105c1a10dc2401880d12fada860267292313a07411c0ec708e85a5c83e805c31a8c804014c2ddfff11e86e2ba11779d68976892500a2d186941a205234a213219ed12da8b0ea283682f2e3f71e9c5a2c4f12e713e49bdbee533bd0af5f6cdd4f92075b6504bcbd4692bae7bf1a2f850fc3efd03477f605e36f3938c0000000049454e44ae426082",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "View Bit Plane",
                args: ["Green", 3]
            },
            {
                op: "To Hex",
                args: ["None"]
            }
        ]
    },
    {
        name: "View Bit Plane: malformed PNG",
        input: PNG_HEX.replace("49484452", "49424452"),
        // What the operation must do is report the failure rather than throw. The text in
        // the brackets is jimp's, and it changes between its releases - 1.6.1 bumped
        // file-type from v16 to v21 and started saying "Could not find MIME for Buffer" -
        // so match only the part the operation is responsible for.
        expectedMatch: /^Error loading image\. \(Error: .+\)$/,
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "View Bit Plane",
                args: ["Red", 0]
            }
        ]
    },
    {
        name: "Randomize Colour Palette",
        "input": PNG_HEX,
        expectedOutput: "89504e470d0a1a0a0000000d494844520000002000000020080300000044a48ac60000020d504c544532809bf9503488f7b731c3805477edfc557587cba2c98d20c1afa9864bb1dfc6ad73b634c5e76ff2b746d3b5cd46f9673dd7036892bee923a0dc4788e15494bf5bbfa6e6fb4b28a5a3690f5b006e5cf2ec75c1a39503c8cd729d6848641e374c47892d36e9ca4ad7bf618adc5cd87a131416c34a7787d2e78b9d423611d29d4a085fa9c886b7e2a8c21fa6cb64e9b6188bb2d7f46574b49cc740c1f6b59d9eba269948995b16ff3694c6eb9b376fd7bba584c7a69a7fd380f9e1c0b79e1bc5b825f655a6a249c712aaf5d8cd85cb963cd753af4ee41c4bfeed98a7314392c4f667636bae7e16e616944809551e8f54ad4a30771baa0791fe4f7b2a8b889a63c2640cbf32554cbe08c4cb21cc9486f4906f28f51f43e0eeb084a03eaded1f2f875ed3f47b4911a5f71ec92a7ff22783d33565c01bace3bd9c92dc7b2da4bdb8e0166c71e64aa5aa19325fa86aa21ba4f0ba81d6d43155c6462af908be27ddd5df46e2eda7dfe20c2b8e8e315843762c72a66cec59416958c8148068e6bdf54be221461cbdd9defc9788166688ae80b34d29709f152f57888d40c9d8364a53bfd567ded95646119b5636e048054a1d46fd88c7af5110dbb67328361777787cb1bc8d33cbafe2ce48529c0d1e4ac05468cabb9a496a677327c9cc39bff89d57c6474e3d922ea615fb3026c34eb85c21e91c40783ccd769920e9c1499de3dfd956e27008fe805479f998fbb82b4fd30d914070000001c049444154780175c1075bd3401800e0af9cca7da2c55ed014a316f700170a4e5cd54add9e03b8b88b8baa715449c53db1eebd70e0debfd1bb92f25cdaf0bee0172a2383606083879453c4a115c38643a970e5884884318a8806568d1c65825fb49ce551ccab368cd1a00b5bac0fc5820ad08d611e8a9ee858d08d639e181654d78026c23c31ec371e341398278605d11ad04c9cc4fa50f4442783cf94a92c8f6281097ed32ca650cc9b6e186128623185a25235a3d684621653282a7510c0620a45a50e02584ca1a8cc8400b3662b73e62af51060de7ca5ac416984120b162e5a2c2d59dab44c5abe028aad5c159756af49ac6d4e4aebd683df868d9b36c7e35bb6f204d9b63d996cdeb1b3a515746dc2deb57bcfde7dfb0fa4da0f1e3a7ce46847fa18688e9f10b6c34f9e3a7d26537bb6fd1ce9ec70dd2c68ce0b613b9cf3ae0b998b440a5f722f83ee8a10b6c339bf7a2d739d480d37dc9b2da0b92584ed70cebb6e77df4911424269d7cd81e6ee3d613b5cbaffe02191428f1ee79e80eee933dbe1cf5fbc7cf53a974d9b249485626fdef670feeefd878ff5bd29421a3f41a9cf5fb8942092f915827cfbfe83f3042166e74f18c0afdf7ffe36f5fe03dd7f9aa769a77445ede90000000049454e44ae426082",
        recipeConfig: [
            {
                op: "From Hex",
                args: ["None"]
            },
            {
                op: "Randomize Colour Palette",
                args: ["myseed"]
            },
            {
                op: "To Hex",
                args: ["None"]
            }
        ]
    },
    /* { This operation only works in a browser
        name: "Optical Character Recognition",
        input: "iVBORw0KGgoAAAANSUhEUgAAAUAAAAC0CAIAAABqhmJGAAAAAXNSR0IArs4c6QAAAARnQU1BAACxjwv8YQUAAAAJcEhZcwAADsMAAA7DAcdvqGQAAASuSURBVHhe7dftVdswAIbRzsVAzMM0XabDUCOUxLYsWW4Jp+/pvf9w9GH76CHw4x2IJWAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAI9p8G/PbyY8rL2686g8t+vnqHTyfgIYfvz/26veTXn/UKX8+f0EU9bHrtu/6KfAN/AwEXAj7lFf2TBFw4nae8on+SgIvJ01n/KLzpDK+L3bT/Ap4O+HC+V12mTH+M3gzcLbIY/EO6HfxYp13k09nb6r3UqcdnjoCL3ll72J26h+35Oxy2XvZ0wOLaXq9v2+F1UC+7RZtMZ/DnfX1lwDOPzwUCLo7O2trtDK8H3M/iqoc6bj1subT68XTA/F7bGJooyzKbhTvLPHY8eJLHlbNX1DqYUVfdXbqwJjsCLsans37aNNJM6w68OR0wv9f9ymKw3k67yn2ZZpHlg3a3zis60s6oV+ZvlzMCLoanc3Dsdt9TdWT/lM8OmNjr5KY72jmzq1zfrbvXtVtmRMDF8HTWcgaaqIrD1U4G/MFewxrW262s5jS/Fzpmdts6mnHy+Fwl4GJ0OjsNrG1P/y7CNo3+gEt7jW56MVprNed7A/5w+n6YJ+BieDpnj/jO6pweTz0acGWvmZveL9XOmd3x6wKuTt8PEwRczLRw4eje1XX7c/cDruw1uuneOu2c4aOvzI57mJhRh1xZlQ0BF+Oz9vcF96fuB1zYa7R2b5mD6/XSwdfg8snj4q21+W/L02dfzIxhQMDFyTm6Hd7m+JYP7rPKT5sRuzhOBywm91rUkYc3fV9ltchtr8VmzuGOdfDB9N1tFYefNfdXLmyGjNZkhoCLUQufVqd/7z7rUcLW/XieDvg0s9difNOdRV5ePibt5vTuazusWbF9rs2E5v4mH58LBFyMW7g5OID7s9cMuTygmt9rcNPb5MrAz0lHc3Z9Ht7XZsxqxO36ZtLR/c0+PpMEzLOc/4LhrwmYZ6lfywJ+JgHzJPr9DgLmi23/zdXvcwmYL7YKWL1PJ2AIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmAIJmCI9f7+G6yFxVg/GyYwAAAAAElFTkSuQmCC",
        expectedOutput: "Tesseract.js\n",
        recipeConfig: [
            {
                "op": "From Base64",
                "args": ["A-Za-z0-9+/=", true]
            },
            {
                "op": "Optical Character Recognition",
                "args": [false]
            }
        ]
    } */
]);
