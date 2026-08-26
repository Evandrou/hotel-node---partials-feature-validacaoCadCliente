const express = require("express");

const { body, validationResult } = require("express-validator");

const router = express.Router();


router.get("/", (req, res)=>{
    res.render("pages/index-adm");
})

router.get("/adm-cliente", (req, res)=>{
    res.render("pages/adm-cliente");
})

router.get("/adm-cliente-novo", (req, res)=>{
    res.render("pages/adm-cliente-novo");
})
router.post(
    "/adm-cliente-novo",

    [
        body("nome")
            .trim()
            .notEmpty()
            .withMessage("O nome é obrigatório."),

        body("cep")
    .trim()
    .notEmpty()
    .withMessage("O CEP é obrigatório.")
    .matches(/^\d{8}$/)
    .withMessage("Digite um CEP válido."),

        body("nomeUsuario")
            .trim()
            .notEmpty()
            .withMessage("O nome de usuário é obrigatório.")
            .isLength({ min: 3 })
            .withMessage("O nome de usuário deve ter pelo menos 3 caracteres."),

        body("email")
            .trim()
            .notEmpty()
            .withMessage("O e-mail é obrigatório.")
            .isEmail()
            .withMessage("Digite um e-mail válido."),

        body("senha")
            .notEmpty()
            .withMessage("A senha é obrigatória.")
            .isLength({ min: 6 })
            .withMessage("A senha deve ter pelo menos 6 caracteres.")
    ],

    (req, res) => {

        const errors = validationResult(req);

        if (!errors.isEmpty()) {
            return res.render("pages/adm-cliente-novo", {
                errors: errors.array(),
                oldData: req.body
            });
        }

        console.log("Cliente válido:", req.body);

        res.send("Cliente cadastrado com sucesso!");
    }
);

router.get("/adm-cliente-edit", (req, res)=>{
    res.render("pages/adm-cliente-edit");
})

router.get("/adm-cliente-list", (req, res)=>{
    res.render("pages/adm-cliente-list");
})

router.get("/adm-cliente-del", (req, res)=>{
    res.render("pages/adm-cliente-del");
})







module.exports = router;