<?php
/**
 * Module TableScroll para Dolibarr
 * - Drag-to-scroll en tablas
 * - Scrollbar arriba
 * - Fix CSS overflow horizontal
 */

include_once DOL_DOCUMENT_ROOT . "/core/modules/DolibarrModules.class.php";

class modTableScroll extends DolibarrModules
{
    public function __construct($db)
    {
        global $langs, $conf;

        $this->db = $db;

        // Identificador único del módulo (usar un número > 500000 para módulos custom)
        $this->numero = 500700;
        $this->rights_class = "tablescroll";
        $this->family = "interface";
        $this->module_position = "90";
        $this->name = preg_replace("/^mod/i", "", get_class($this));
        $this->description =
            "Mejora la navegación horizontal en tablas: drag-to-scroll, scrollbar arriba y fix de layout.";
        $this->version = "1.0";
        $this->const_name = "MAIN_MODULE_" . strtoupper($this->name);
        $this->picto = "grip";
        $this->editor_name = "Ninja Labs";
        $this->editor_url = "https://ninjalabs.es";

        // Dependencias
        $this->depends = [];
        $this->requiredby = [];
        $this->conflictwith = [];
        $this->langfiles = [
            "tablescroll@tablescroll",
            "tablescroll@tablescroll@en_US",
        ];

        // Constantes del módulo
        $this->const = [];

        // No añade menús ni permisos, es solo UI
        $this->menu = [];
        $this->rights = [];

        // CSS y JS que se inyectan en todas las páginas
        $this->module_parts = [
            "css" => ["/custom/tablescroll/css/tablescroll.css"],
            "js" => ["/custom/tablescroll/js/tablescroll.js"],
        ];
    }

    public function init($options = "")
    {
        return $this->_init([], $options);
    }

    public function remove($options = "")
    {
        return $this->_remove([], $options);
    }
}
